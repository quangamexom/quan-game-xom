export type SocialChannelId = 'facebook' | 'telegram' | 'discord' | 'youtube' | 'tiktok';

export interface SocialChannel {
  id: SocialChannelId;
  name: string;
  url: string;
  title: string;
  ariaLabel: string;
  /** 6-col desktop grid span: Row 1 (3 cards) = md:col-span-2, Row 2 (2 cards) = md:col-span-3 */
  gridSpanClass: 'md:col-span-2' | 'md:col-span-3';
  /** Compact circular icon hover classes for Navbar & Footer */
  iconHoverClass: string;
  /** Landing Page v2 (Smoked Glass) card config */
  landing: {
    handle: string;
    description: string;
    badge: string;
    cta: string;
    iconColorClass: string;
    spotlightRgb: string;
    hoverBorderColor: string;
    btnStyle: string;
  };
  /** Legacy Portal SocialCommunitySection card config */
  portal: {
    handle: string;
    description: string;
    badge: string;
    cta: string;
    iconColorClass: string;
    gradient: string;
    borderColor: string;
    btnBg: string;
  };
}

/**
 * Single source of truth for all 5 official Quán Game Xóm community & media channels.
 */
export const SOCIAL_CHANNELS: readonly SocialChannel[] = [
  {
    id: 'facebook',
    name: 'Facebook Fanpage',
    url: 'https://www.facebook.com/quangamexomreboot/',
    title: 'Facebook Quán Game Xóm',
    ariaLabel: 'Facebook Quán Game Xóm',
    gridSpanClass: 'md:col-span-2',
    iconHoverClass: 'hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white',
    landing: {
      handle: '@quangamexomreboot',
      description:
        'Kênh chính thức lên bài hoài niệm, chuyện tiệm băng 90s, tin tức dự án Việt hóa và tụ họp hơn 45.000 anh em mỗi ngày.',
      badge: 'CỘNG ĐỒNG 45K+',
      cta: 'Vào Fanpage Ngay',
      iconColorClass: 'text-[#60A5FA]',
      spotlightRgb: '24, 119, 242',
      hoverBorderColor: 'rgba(96, 165, 250, 0.36)',
      btnStyle: 'bg-[#1877F2] hover:bg-[#2A85F7] text-white',
    },
    portal: {
      handle: '@quangamexomreboot',
      description: 'Cập nhật tin tức game mới, link tải dự phòng và bài viết hoài niệm hàng ngày.',
      badge: 'CỘNG ĐỒNG 45K+',
      cta: 'THAM GIA NGAY',
      iconColorClass: 'text-blue-400',
      gradient: 'from-blue-600/20 to-indigo-900/30',
      borderColor: 'border-blue-500/40 hover:border-blue-400',
      btnBg: 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/30',
    },
  },
  {
    id: 'telegram',
    name: 'Telegram Chính Thức',
    url: 'https://t.me/quangamexomofficial',
    title: 'Telegram Quán Game Xóm',
    ariaLabel: 'Telegram Quán Game Xóm',
    gridSpanClass: 'md:col-span-2',
    iconHoverClass: 'hover:bg-[#229ED9] hover:border-[#229ED9] hover:text-white',
    landing: {
      handle: '@quangamexomofficial',
      description:
        'Kênh thông báo nhanh tin mới nhất từ Chủ Quán, lịch phát hành patch Việt hóa và hoạt động cộng đồng 24/7.',
      badge: 'THÔNG BÁO 24/7',
      cta: 'Tham Gia Telegram',
      iconColorClass: 'text-[#38BDF8]',
      spotlightRgb: '14, 125, 184',
      hoverBorderColor: 'rgba(56, 189, 248, 0.36)',
      btnStyle: 'bg-[#0E7DB8] hover:bg-[#148ECE] text-white',
    },
    portal: {
      handle: '👉 Telegram Quán Game Xóm',
      description:
        'Kênh thông báo tải game siêu tốc, cập nhật fix lỗi và nhận request game Việt Hóa 24/7.',
      badge: 'LINK TẢI FAST 24/7',
      cta: 'THAM GIA NGAY',
      iconColorClass: 'text-cyan-400 fill-cyan-400/20',
      gradient: 'from-cyan-600/20 to-blue-900/30',
      borderColor: 'border-cyan-500/40 hover:border-cyan-400',
      btnBg: 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black shadow-cyan-500/30',
    },
  },
  {
    id: 'discord',
    name: 'Discord Quán Game Xóm',
    url: 'https://discord.gg/4XG76eeXWp',
    title: 'Discord Quán Game Xóm',
    ariaLabel: 'Discord Quán Game Xóm',
    gridSpanClass: 'md:col-span-2',
    iconHoverClass: 'hover:bg-[#5865F2] hover:border-[#5865F2] hover:text-white',
    landing: {
      handle: 'discord.gg/4XG76eeXWp',
      description:
        'Phòng trà chém gió, giao lưu voice chat và sinh hoạt cùng mấy ông chú U40/U50 chuyên ngành game thủ.',
      badge: 'PHÒNG TRÀ & VOICE CHAT',
      cta: 'Tham Gia Discord',
      iconColorClass: 'text-[#818CF8]',
      spotlightRgb: '88, 101, 242',
      hoverBorderColor: 'rgba(129, 140, 248, 0.38)',
      btnStyle: 'bg-[#5865F2] hover:bg-[#6A76F6] text-white',
    },
    portal: {
      handle: '👉 Discord Quán Game Xóm',
      description:
        'Phòng trà chém gió, chia sẻ mã cheat, giao lưu đấu giải PS1 & Yugioh trực tuyến.',
      badge: 'VOICE CHÁT & GIẢ LẬP',
      cta: 'THAM GIA NGAY',
      iconColorClass: 'text-indigo-400 fill-indigo-400/20',
      gradient: 'from-indigo-600/20 to-purple-900/30',
      borderColor: 'border-indigo-500/40 hover:border-indigo-400',
      btnBg: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/30',
    },
  },
  {
    id: 'youtube',
    name: 'YouTube Quán Game Xóm',
    url: 'https://www.youtube.com/@QuanGameXom',
    title: 'YouTube Quán Game Xóm',
    ariaLabel: 'YouTube Quán Game Xóm',
    gridSpanClass: 'md:col-span-3',
    iconHoverClass: 'hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white',
    landing: {
      handle: '@QuanGameXom',
      description:
        'Quán beer của game thủ trên Internet — xem livestream phá đảo, video gameplay và clip cắt lại cực cuốn.',
      badge: 'LIVE & GAMEPLAY RETRO',
      cta: 'Xem Kênh Ngay',
      iconColorClass: 'text-[#FF3B3B]',
      spotlightRgb: '255, 0, 0',
      hoverBorderColor: 'rgba(255, 0, 0, 0.42)',
      btnStyle: 'bg-[#D90000] hover:bg-[#FF0000] text-white',
    },
    portal: {
      handle: '@QuanGameXom',
      description:
        'Quán beer của game thủ trên Internet — xem livestream phá đảo, video gameplay và clip cắt lại cực cuốn.',
      badge: 'LIVE & GAMEPLAY RETRO',
      cta: 'XEM KÊNH NGAY',
      iconColorClass: 'text-[#FF0000]',
      gradient: 'from-red-600/20 to-rose-950/30',
      borderColor: 'border-[#FF0000]/40 hover:border-[#FF0000]',
      btnBg: 'bg-[#D90000] hover:bg-[#FF0000] text-white shadow-red-600/30',
    },
  },
  {
    id: 'tiktok',
    name: 'TikTok Quán Game Xóm',
    url: 'https://www.tiktok.com/@quangamexom',
    title: 'TikTok Quán Game Xóm',
    ariaLabel: 'TikTok Quán Game Xóm',
    gridSpanClass: 'md:col-span-3',
    iconHoverClass: 'hover:bg-[#FF0050] hover:border-[#00F2EA] hover:text-white',
    landing: {
      handle: '@quangamexom',
      description:
        'Highlight game tuổi thơ, mẹo chơi nhanh và những khoảnh khắc retro 8-bit/16-bit gọn nhẹ mỗi ngày.',
      badge: 'CLIP NGẮN HOÀI NIỆM',
      cta: 'Theo Dõi Ngay',
      iconColorClass: 'text-[#00F2EA]',
      spotlightRgb: '0, 242, 234',
      hoverBorderColor: 'rgba(255, 0, 80, 0.42)',
      btnStyle: 'bg-[#D90046] hover:bg-[#FF0050] text-white',
    },
    portal: {
      handle: '@quangamexom',
      description:
        'Highlight game tuổi thơ, mẹo chơi nhanh và những khoảnh khắc retro 8-bit/16-bit gọn nhẹ mỗi ngày.',
      badge: 'CLIP NGẮN HOÀI NIỆM',
      cta: 'THEO DÕI NGAY',
      iconColorClass: 'text-[#00F2EA]',
      gradient: 'from-[#00F2EA]/15 to-[#FF0050]/20',
      borderColor: 'border-[#00F2EA]/40 hover:border-[#FF0050]',
      btnBg: 'bg-[#D90046] hover:bg-[#FF0050] text-white shadow-[#FF0050]/30',
    },
  },
] as const;
