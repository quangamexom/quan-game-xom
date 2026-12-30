import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { MessageCircle, Sparkles } from 'lucide-react';
import {
  EASE_MASCOT_POP,
  EASE_OUT_EXPO,
  MOTION_DURATION,
  VIEWPORT_ONCE,
  fadeUpVariants,
} from './motionConfig';

interface MascotProfile {
  id: 'chu-quan' | 'tifa';
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  badgeBg: string;
  vibe: string;
  bio: string;
  traits: string[];
  quotes: string[];
}

const MASCOTS: MascotProfile[] = [
  {
    id: 'chu-quan',
    name: 'Chủ Quán',
    role: 'Chủ Quán Game • Hệ U40/50',
    image: '/assets/landing/mascot-chu-quan.png',
    imageAlt: 'Mascot Chủ Quán Game Xóm — kính đen, áo tanktop Chủ Quán, quần short jeans và dép lào',
    accentColor: '#F5A623',
    badgeBg: 'bg-[#F5A623]/12 border-[#F5A623]/35 text-[#F5A623]',
    vibe: 'Vibe 2000s Việt Nam • Tự tin, hay trêu nhưng có tâm',
    bio: 'Gã chủ tiệm ngồi ghế nhựa đỏ, đeo kính đen, mê PS1, SNES và nhạc 8x–9x. Chuyên kể chuyện ký ức tiệm băng, chém gió tới công chuyện và giữ sân chơi sạch cho anh em.',
    traits: ['Kính đen signature', 'Sting & Cà phê đá', 'Kể chuyện xưa'],
    quotes: [
      'Ngồi ghế nhựa đỏ làm ly cà phê đá đã mấy ông chú!',
      'Kể cho vui thôi, đừng có tin hết – Quán Game Xóm.',
      'Chủ Quán lên đèn rồi, tối nay bàn chuyện game nào đây anh em?',
    ],
  },
  {
    id: 'tifa',
    name: 'Tifa Quán Game Xóm',
    role: 'Bartender • Hậu Cần Quán',
    image: '/assets/landing/mascot-tifa.png',
    imageAlt: 'Mascot Tifa Quán Game Xóm mặc tạp dề Quán Game Xóm bưng khay bia lạnh',
    accentColor: '#E06C5F',
    badgeBg: 'bg-[#B9382C]/20 border-[#E06C5F]/40 text-[#F3A89E]',
    vibe: 'Healing • Ấm áp • Năng lượng quán bia đêm',
    bio: 'Bóng hồng hậu cần quen thuộc của xóm game — chuyên bưng bia lạnh, pha Sting đỏ, tiếp mì Hảo Hảo và lắng nghe chuyện đời, chuyện game của anh em sau giờ tan ca.',
    traits: ['Tạp dề QGX', 'Bia lạnh & Mì Hảo Hảo', 'Năng lượng tích cực'],
    quotes: [
      'Bia lạnh vừa ra, mấy ông chú ngồi xuống nghỉ tay chút nhé!',
      'Chơi gì thì chơi, nhớ giữ gìn cột sống nha anh em!',
      'Quán luôn mở đèn đón anh em ghé chơi mỗi tối!',
    ],
  },
];

export const LandingBrandStory: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [quoteIdx, setQuoteIdx] = useState<Record<string, number>>({
    'chu-quan': 0,
    tifa: 0,
  });
  const [activeBubble, setActiveBubble] = useState<string | null>(null);

  const handleMascotTap = (id: string, quotesLength: number) => {
    setQuoteIdx((prev) => ({
      ...prev,
      [id]: ((prev[id] ?? 0) + 1) % quotesLength,
    }));
    setActiveBubble(id);
  };

  return (
    <section
      id="story-section"
      className="relative py-20 sm:py-28 border-b border-white/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-3xl mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.18em] text-[#F5A623] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            BẢN SẮC QUÁN GAME XÓM
          </span>
          <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-wide text-[#F5EFE4] leading-[1.08]">
            KHÔNG CHỈ LÀ GAME — LÀ CẢ MỘT{' '}
            <span className="text-[#F5A623]">GÓC KÝ ỨC ĐẦU NGÕ</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base font-body text-slate-300 leading-relaxed">
            Quán Game Xóm sinh ra cho những ông chú 8x–9x bận rộn đi làm, lo gia đình nhưng vẫn giữ một góc nhỏ cho tiếng quạt máy CRT, đĩa PS1 trầy xước và những buổi tối tụ họp cười nghiêng ngả cùng anh em.
          </p>
        </motion.div>

        {/* Daytime Sitcom Banner Showcase (Preserved Artwork, Subtle Hover Depth) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: MOTION_DURATION.hero, ease: EASE_OUT_EXPO }}
          className="mb-16 sm:mb-20"
        >
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.95)] bg-[#0B101D] group">
            <img
              src="/assets/landing/banner-nostalgic.webp"
              alt="Quán Game Xóm — Quán game đầu ngõ của những gã trai già"
              loading="lazy"
              className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-[1.018]"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070B15]/80 to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6 flex items-center justify-between text-[11px] sm:text-xs font-display text-[#F5EFE4]/90">
              <span className="px-2.5 py-1 rounded-md bg-[#070B15]/75 backdrop-blur-sm border border-white/10 uppercase tracking-wider">
                Không khí xóm game 90s–2000s
              </span>
              <span className="hidden sm:inline font-body text-slate-300">
                Nơi mấy ông chú mê game cũ tụ họp
              </span>
            </div>
          </div>
        </motion.div>

        {/* Mascot Stage: Chủ Quán & Tifa (Clean Alpha Cutouts + Interactive Dialogue) */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#7CE4F4]">
              NHÂN VẬT CẦM TRỊCH QUÁN
            </span>
            <h3 className="font-anton text-2xl sm:text-4xl uppercase tracking-wide text-[#F5EFE4] mt-1">
              GẶP CHỦ QUÁN &amp; TIFA
            </h3>
          </div>
          <p className="text-xs sm:text-sm font-body text-slate-400">
            Bấm vào nhân vật để nghe một câu chào đúng chất Quán Game Xóm
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6">
          {MASCOTS.map((mascot, index) => {
            const currentQuote = mascot.quotes[quoteIdx[mascot.id] ?? 0];
            const isSpeaking = activeBubble === mascot.id;

            return (
              <motion.div
                key={mascot.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: MOTION_DURATION.enter,
                  delay: index * 0.1,
                  ease: EASE_OUT_EXPO,
                }}
                onClick={() => handleMascotTap(mascot.id, mascot.quotes.length)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleMascotTap(mascot.id, mascot.quotes.length);
                  }
                }}
                className="relative qgx-surface qgx-surface-hover rounded-3xl p-6 sm:p-8 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]"
              >
                {/* Top subtle color rule matching mascot palette */}
                <div
                  className="absolute top-0 inset-x-8 h-[2px] rounded-full opacity-75"
                  style={{ backgroundColor: mascot.accentColor }}
                />

                <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 sm:gap-7">
                  {/* Mascot Cutout Stage */}
                  <div className="relative w-40 sm:w-44 h-60 sm:h-64 shrink-0 flex items-end justify-center">
                    {/* Soft floor shadow — natural grounded depth, not neon glow */}
                    <div className="absolute bottom-1 w-28 h-4 rounded-full bg-black/60 blur-md" />

                    {/* Interactive Speech Bubble */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${mascot.id}-${quoteIdx[mascot.id]}`}
                        initial={{ opacity: 0, y: 8, scale: 0.94 }}
                        animate={{
                          opacity: isSpeaking ? 1 : 0,
                          y: isSpeaking ? 0 : 6,
                          scale: isSpeaking ? 1 : 0.96,
                        }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-56 z-20 pointer-events-none"
                      >
                        <div className="relative bg-[#F5EFE4] text-[#0B1222] text-xs font-body font-semibold px-3.5 py-2.5 rounded-xl shadow-xl border border-black/10 text-center leading-snug">
                          “{currentQuote}”
                          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#F5EFE4] rotate-45 border-r border-b border-black/10" />
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <motion.img
                      src={mascot.image}
                      alt={mascot.imageAlt}
                      loading="lazy"
                      whileHover={
                        prefersReduced
                          ? undefined
                          : { y: -8, scale: 1.03, transition: { duration: 0.32, ease: EASE_MASCOT_POP } }
                      }
                      className="relative z-10 h-full w-auto max-w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] select-none"
                    />
                  </div>

                  {/* Mascot Details */}
                  <div className="flex-1 text-center sm:text-left space-y-3">
                    <span
                      className={`inline-block text-[10px] font-display font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-md border ${mascot.badgeBg}`}
                    >
                      {mascot.role}
                    </span>

                    <h4 className="font-anton text-2xl sm:text-3xl uppercase tracking-wide text-[#F5EFE4]">
                      {mascot.name}
                    </h4>

                    <p className="text-xs font-display font-semibold text-slate-400">
                      {mascot.vibe}
                    </p>

                    <p className="text-xs sm:text-sm font-body text-slate-300 leading-relaxed">
                      {mascot.bio}
                    </p>

                    {/* Traits */}
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                      {mascot.traits.map((trait) => (
                        <span
                          key={trait}
                          className="text-[11px] font-body text-slate-300 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-lg"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>

                    <div className="pt-1 flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-[#F5A623]/90 group-hover:text-[#F5A623]">
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Bấm để nghe thoại</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
