import { put, list, del } from "@vercel/blob";

export interface NetplayRoomStatus {
  roomId: string;
  p1Ready: boolean;
  p2Joined: boolean;
  p2Ready: boolean;
  started: boolean;
  gameId?: string;
  createdAt: number;
  updatedAt: number;
  // WebRTC Remote Play Together Signaling fields
  hostOffer?: string;
  guestAnswer?: string;
  hostIceCandidates?: string[];
  guestIceCandidates?: string[];
  signalSessionId?: string;
}

// In-memory fallback when BLOB_READ_WRITE_TOKEN is not available.  Do not use
// this as the source of truth when Blob is configured: Vercel can route the
// host and guest requests to different serverless instances.
const inMemoryRooms = new Map<string, NetplayRoomStatus>();
const immutableSignalCache = new Map<string, string>();

async function persistRoom(room: NetplayRoomStatus): Promise<void> {
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (!blobToken) return;

  await put(`netplay-rooms/${room.roomId}.json`, JSON.stringify(room), {
    access: "public",
    token: blobToken,
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: "application/json"
  });
}

// Signaling must not use the mutable room JSON: concurrent serverless ICE
// requests overwrite each other's answers/candidates, and overwritten public
// blobs can be cached for up to a minute. Store each message at a unique path.
async function readImmutableSignals(roomId: string, token: string): Promise<Partial<NetplayRoomStatus> | null> {
  const prefix = `netplay-signals/${roomId}/`;
  const { blobs } = await list({ token, prefix, limit: 1000 });
  const offers = blobs.filter((blob) => blob.pathname.startsWith(prefix) && blob.pathname.endsWith('/offer.json'));
  if (!offers.length) return null;

  const latestOffer = offers.reduce((latest, blob) =>
    new Date(blob.uploadedAt).getTime() > new Date(latest.uploadedAt).getTime() ? blob : latest
  );
  const sessionId = latestOffer.pathname.slice(prefix.length, -'/offer.json'.length);
  const sessionPrefix = `${prefix}${sessionId}/`;
  const sessionBlobs = blobs.filter((blob) => blob.pathname.startsWith(sessionPrefix));
  const answer = sessionBlobs.filter((blob) => blob.pathname.includes('/answer-'))
    .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())[0];

  const readPayload = async (url: string): Promise<string | null> => {
    const cached = immutableSignalCache.get(url);
    if (cached) return cached;
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) return null;
      const stored = await response.json();
      if (typeof stored.payload !== 'string') return null;
      if (immutableSignalCache.size > 2000) immutableSignalCache.clear();
      immutableSignalCache.set(url, stored.payload);
      return stored.payload;
    } catch (error) {
      console.warn(`[Netplay Signaling] Could not read immutable signal for ${roomId}:`, error);
      return null;
    }
  };

  const hostCandidates = sessionBlobs.filter((blob) => blob.pathname.includes('/candidate-p1-'));
  const guestCandidates = sessionBlobs.filter((blob) => blob.pathname.includes('/candidate-p2-'));
  const [hostOffer, guestAnswer, ...candidatePayloads] = await Promise.all([
    readPayload(latestOffer.url),
    answer ? readPayload(answer.url) : Promise.resolve(null),
    ...hostCandidates.map((blob) => readPayload(blob.url)),
    ...guestCandidates.map((blob) => readPayload(blob.url))
  ]);
  if (!hostOffer) return null;
  return {
    signalSessionId: sessionId,
    hostOffer,
    guestAnswer: guestAnswer || undefined,
    hostIceCandidates: candidatePayloads.slice(0, hostCandidates.length).filter((item): item is string => Boolean(item)),
    guestIceCandidates: candidatePayloads.slice(hostCandidates.length).filter((item): item is string => Boolean(item))
  };
}

// Auto clean rooms older than 15 minutes
async function cleanOldRooms() {
  const now = Date.now();
  const maxAge = 15 * 60 * 1000; // 15 minutes

  // 1. Clean in-memory
  for (const [id, room] of inMemoryRooms.entries()) {
    if (now - room.createdAt > maxAge) {
      inMemoryRooms.delete(id);
    }
  }

  // 2. Clean Vercel Blob storage periodically
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (blobToken) {
    try {
      const { blobs } = await list({ token: blobToken, prefix: 'netplay-rooms/' });
      for (const blob of blobs) {
        if (now - new Date(blob.uploadedAt).getTime() > maxAge) {
          await del(blob.url, { token: blobToken });
          console.log(`[Netplay Storage] Expired room cleaned from Blob: ${blob.pathname}`);
        }
      }
      const { blobs: signals } = await list({ token: blobToken, prefix: 'netplay-signals/', limit: 1000 });
      for (const blob of signals) {
        if (now - new Date(blob.uploadedAt).getTime() > maxAge) {
          await del(blob.url, { token: blobToken });
        }
      }
    } catch (err) {
      console.warn('[Netplay Storage] Error during auto cleanup of expired blobs:', err);
    }
  }
}

export async function createNetplayRoom(roomId: string, meta?: { gameId?: string }): Promise<NetplayRoomStatus> {
  cleanOldRooms().catch(() => {});

  const cleanId = roomId.trim().toLowerCase();
  const now = Date.now();
  const roomData: NetplayRoomStatus = {
    roomId: cleanId,
    p1Ready: true,
    p2Joined: false,
    p2Ready: false,
    started: false,
    gameId: meta?.gameId,
    createdAt: now,
    updatedAt: now,
    hostOffer: undefined,
    guestAnswer: undefined,
    hostIceCandidates: [],
    guestIceCandidates: []
  };

  inMemoryRooms.set(cleanId, roomData);

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (blobToken) {
    await persistRoom(roomData);
    console.log(`[Netplay Storage] Created room on Vercel Blob: ${cleanId}`);
  }

  return roomData;
}

export async function joinNetplayRoom(roomId: string): Promise<NetplayRoomStatus | null> {
  const cleanId = roomId.trim().toLowerCase();
  let room = await getRoomStatus(cleanId) || undefined;

  const now = Date.now();
  if (!room) {
    room = {
      roomId: cleanId,
      p1Ready: true,
      p2Joined: true,
      p2Ready: false,
      started: false,
      createdAt: now,
      updatedAt: now,
      hostIceCandidates: [],
      guestIceCandidates: []
    };
  } else {
    room.p2Joined = true;
    room.updatedAt = now;
  }

  inMemoryRooms.set(cleanId, room);

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (blobToken) {
    await persistRoom(room);
    console.log(`[Netplay Storage] Player 2 joined room on Vercel Blob: ${cleanId}`);
  }

  return room;
}

export async function setPlayerReady(roomId: string, role: 'p1' | 'p2' = 'p2'): Promise<NetplayRoomStatus | null> {
  const cleanId = roomId.trim().toLowerCase();
  let room = await getRoomStatus(cleanId) || undefined;

  const now = Date.now();
  if (!room) {
    room = {
      roomId: cleanId,
      p1Ready: true,
      p2Joined: true,
      p2Ready: role === 'p2',
      started: false,
      createdAt: now,
      updatedAt: now,
      hostIceCandidates: [],
      guestIceCandidates: []
    };
  } else {
    if (role === 'p1') room.p1Ready = true;
    if (role === 'p2') {
      room.p2Joined = true;
      room.p2Ready = true;
    }
    room.updatedAt = now;
  }

  inMemoryRooms.set(cleanId, room);

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (blobToken) {
    await persistRoom(room);
    console.log(`[Netplay Storage] Player ${role} is READY in room on Vercel Blob: ${cleanId} (p2Ready: ${room?.p2Ready})`);
  }

  return room;
}

export async function startNetplayRoom(roomId: string): Promise<NetplayRoomStatus | null> {
  const cleanId = roomId.trim().toLowerCase();
  let room = await getRoomStatus(cleanId) || undefined;

  const now = Date.now();
  if (!room) {
    room = {
      roomId: cleanId,
      p1Ready: true,
      p2Joined: true,
      p2Ready: true,
      started: true,
      createdAt: now,
      updatedAt: now,
      hostIceCandidates: [],
      guestIceCandidates: []
    };
  } else {
    room.started = true;
    room.updatedAt = now;
  }

  inMemoryRooms.set(cleanId, room);

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (blobToken) {
    await persistRoom(room);
    console.log(`[Netplay Storage] Room ${cleanId} marked as STARTED on Vercel Blob`);
  }

  return room;
}

export async function getRoomStatus(roomId: string): Promise<NetplayRoomStatus | null> {
  if (!roomId) return null;
  const cleanId = String(roomId).split('?')[0].split('&')[0].trim().toLowerCase();
  if (!cleanId) return null;

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

  // Local development runs without Blob, so memory remains a useful fallback.
  // In production Blob must be checked first, otherwise a host keeps serving
  // its own stale in-memory copy after the guest presses Ready.
  const memoryRoom = inMemoryRooms.get(cleanId);
  if (!blobToken && memoryRoom) {
    // Check if expired (> 15 mins)
    if (Date.now() - memoryRoom.createdAt > 15 * 60 * 1000) {
      inMemoryRooms.delete(cleanId);
      return null;
    }
    return memoryRoom;
  }

  // 2. If not found in memory and Vercel Blob token exists (e.g. cold start / multi-instance), fallback to Blob
  if (blobToken) {
    try {
      const { blobs } = await list({ token: blobToken, prefix: `netplay-rooms/${cleanId}` });
      const targetBlob = blobs.find(b => b.pathname === `netplay-rooms/${cleanId}.json` || b.pathname.endsWith(`/${cleanId}.json`));
      if (targetBlob && targetBlob.url) {
        // Check age (> 15 mins)
        if (targetBlob.uploadedAt && Date.now() - new Date(targetBlob.uploadedAt).getTime() > 15 * 60 * 1000) {
          try {
            await del(targetBlob.url, { token: blobToken });
          } catch (delErr) {}
          inMemoryRooms.delete(cleanId);
          return null;
        }

        try {
          const fetchUrl = targetBlob.url.includes('?') 
            ? `${targetBlob.url}&_t=${Date.now()}` 
            : `${targetBlob.url}?_t=${Date.now()}`;
          
          const res = await fetch(fetchUrl, {
            headers: {
              'Cache-Control': 'no-cache, no-store, must-revalidate',
              'Pragma': 'no-cache',
              'Expires': '0'
            }
          });

          if (res.ok) {
            const data = (await res.json()) as NetplayRoomStatus;
            if (data && data.roomId) {
              if (data.started) {
                try {
                  const signals = await readImmutableSignals(cleanId, blobToken);
                  if (signals) Object.assign(data, signals);
                } catch (error) {
                  console.warn(`[Netplay Signaling] Could not list immutable signals for ${cleanId}:`, error);
                }
              }
              inMemoryRooms.set(cleanId, data);
              return data;
            }
          } else if (res.status === 404) {
            console.log(`[Netplay Storage] Blob for room ${cleanId} returned 404 (room not found).`);
            inMemoryRooms.delete(cleanId);
            return null;
          } else {
            console.warn(`[Netplay Storage] Blob fetch returned status ${res.status} for ${cleanId}`);
          }
        } catch (fetchErr) {
          console.warn(`[Netplay Storage] Failed to fetch targetBlob url for ${cleanId}:`, fetchErr);
        }
      }
    } catch (err) {
      console.warn(`[Netplay Storage] Error reading room from Vercel Blob (${cleanId}):`, err);
    }
  }

  return null;
}

export async function deleteNetplayRoom(roomId: string): Promise<boolean> {
  const cleanId = roomId.trim().toLowerCase();
  inMemoryRooms.delete(cleanId);

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (blobToken) {
    try {
      const { blobs } = await list({ token: blobToken, prefix: `netplay-rooms/${cleanId}` });
      const targetBlob = blobs.find(b => b.pathname === `netplay-rooms/${cleanId}.json` || b.pathname.includes(`${cleanId}.json`));
      if (targetBlob) {
        await del(targetBlob.url, { token: blobToken });
        console.log(`[Netplay Storage] Deleted room from Vercel Blob: ${cleanId}`);
      }
      const { blobs: signals } = await list({ token: blobToken, prefix: `netplay-signals/${cleanId}/`, limit: 1000 });
      await Promise.all(signals.map((blob) => del(blob.url, { token: blobToken })));
    } catch (err) {
      console.warn(`[Netplay Storage] Error deleting room from Vercel Blob (${cleanId}):`, err);
    }
  }

  return true;
}

export async function saveSignalPayload(
  roomId: string,
  type: 'offer' | 'answer' | 'candidate',
  payload: any,
  role: 'p1' | 'p2' = 'p1',
  sessionId?: string
): Promise<NetplayRoomStatus | null> {
  const cleanId = roomId.trim().toLowerCase();
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (blobToken && sessionId) {
    if (!/^[a-zA-Z0-9_-]{1,100}$/.test(sessionId)) throw new Error('Invalid signaling session ID');
    const eventName = type === 'offer' ? 'offer.json' : `${type}-${role}-${crypto.randomUUID()}.json`;
    await put(`netplay-signals/${cleanId}/${sessionId}/${eventName}`, JSON.stringify({
      payload: typeof payload === 'string' ? payload : JSON.stringify(payload)
    }), {
      access: 'public',
      token: blobToken,
      addRandomSuffix: false,
      contentType: 'application/json'
    });
    console.log(`[Netplay Signaling] Stored immutable ${type} (${role}) for ${cleanId}/${sessionId}`);
    return null;
  }

  let room = (await getRoomStatus(cleanId)) || undefined;
  const now = Date.now();
  if (!room) {
    room = {
      roomId: cleanId,
      p1Ready: true,
      p2Joined: true,
      p2Ready: true,
      started: true,
      createdAt: now,
      updatedAt: now,
      hostIceCandidates: [],
      guestIceCandidates: []
    };
  }

  const payloadStr = typeof payload === 'string' ? payload : JSON.stringify(payload);

  if (type === 'offer') {
    // When Host creates a new Offer, start a fresh WebRTC signaling handshake
    room.hostOffer = payloadStr;
    room.guestAnswer = undefined;
    room.hostIceCandidates = [];
    room.guestIceCandidates = [];
    console.log(`[Netplay Signaling] 🌟 Registered new SDP Offer for room ${cleanId} (Host P1)`);
  } else if (type === 'answer') {
    room.guestAnswer = payloadStr;
    console.log(`[Netplay Signaling] 🌟 Registered SDP Answer for room ${cleanId} (Guest P2)`);
  } else if (type === 'candidate') {
    if (role === 'p1') {
      if (!room.hostIceCandidates) room.hostIceCandidates = [];
      if (!room.hostIceCandidates.includes(payloadStr)) {
        room.hostIceCandidates.push(payloadStr);
      }
      console.log(`[Netplay Signaling] 🧊 Saved Host ICE candidate #${room.hostIceCandidates.length} for room ${cleanId}`);
    } else {
      if (!room.guestIceCandidates) room.guestIceCandidates = [];
      if (!room.guestIceCandidates.includes(payloadStr)) {
        room.guestIceCandidates.push(payloadStr);
      }
      console.log(`[Netplay Signaling] 🧊 Saved Guest ICE candidate #${room.guestIceCandidates.length} for room ${cleanId}`);
    }
  }

  room.updatedAt = now;
  inMemoryRooms.set(cleanId, room);

  if (blobToken) {
    await persistRoom(room);
    console.log(`[Netplay Signaling] Synced ${type} (${role}) for room ${cleanId} to Vercel Blob`);
  }

  return room;
}


