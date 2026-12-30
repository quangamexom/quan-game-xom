import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MessageSquare, Send, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  VIEWPORT_ONCE,
  editorialFadeVariants,
  communityCardVariants,
  communityContainerVariants,
} from './motionConfig';
import { SpotlightGlassCard } from './SpotlightGlassCard';

const SOCIAL_CHANNELS = [
  {
    name: 'Facebook Fanpage',
    handle: '@quangamexomreboot',
    description:
      'Kênh chính thức lên bài hoài niệm, chuyện tiệm băng 90s, tin tức dự án Việt hóa và tụ họp hơn 45.000 anh em mỗi ngày.',
    url: 'https://www.facebook.com/quangamexomreboot/',
    spotlightRgb: '24, 119, 242',
    hoverBorderColor: 'rgba(96, 165, 250, 0.36)',
    icon: (
      <svg className="w-7 h-7 fill-current text-[#60A5FA]" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    badge: 'CỘNG ĐỒNG 45K+',
    btnStyle: 'bg-[#1877F2] hover:bg-[#2A85F7] text-white',
    cta: 'Vào Fanpage Ngay',
  },
  {
    name: 'Telegram Chính Thức',
    handle: '@quangamexomofficial',
    description:
      'Kênh thông báo nhanh tin mới nhất từ Chủ Quán, lịch phát hành patch Việt hóa và hoạt động cộng đồng 24/7.',
    url: 'https://t.me/quangamexomofficial',
    spotlightRgb: '14, 125, 184',
    hoverBorderColor: 'rgba(56, 189, 248, 0.36)',
    icon: <Send className="w-7 h-7 text-[#38BDF8]" aria-hidden="true" />,
    badge: 'THÔNG BÁO 24/7',
    btnStyle: 'bg-[#0E7DB8] hover:bg-[#148ECE] text-white',
    cta: 'Tham Gia Telegram',
  },
  {
    name: 'Discord Quán Game Xóm',
    handle: 'discord.gg/4XG76eeXWp',
    description:
      'Phòng trà chém gió, giao lưu voice chat và sinh hoạt cùng mấy ông chú U40/U50 chuyên ngành game thủ.',
    url: 'https://discord.gg/4XG76eeXWp',
    spotlightRgb: '88, 101, 242',
    hoverBorderColor: 'rgba(129, 140, 248, 0.38)',
    icon: <MessageSquare className="w-7 h-7 text-[#818CF8]" aria-hidden="true" />,
    badge: 'PHÒNG TRÀ & VOICE CHAT',
    btnStyle: 'bg-[#5865F2] hover:bg-[#6A76F6] text-white',
    cta: 'Tham Gia Discord',
  },
];

export const LandingCommunity: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="community-section"
      className="relative py-20 sm:py-28 text-white overflow-x-clip"
    >
      {/* Wide, ultra-soft static cool ambient wash (3-4% opacity) behind Smoked Glass cards */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-24 bottom-12 pointer-events-none qgx-ambient-wash-cool"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          variants={editorialFadeVariants}
          initial={prefersReduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#F5A623] block mb-2.5">
            KẾT NỐI ANH EM GAME THỦ
          </span>

          <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-wide text-[#F5EFE4] leading-[1.16] text-balance">
            GHÉ BÀN CỘNG ĐỒNG{' '}
            <span className="text-[#F5A623]">QUÁN GAME XÓM</span>
          </h2>

          <p className="text-slate-200/95 font-body text-sm sm:text-base mt-3 leading-relaxed">
            Chọn một kênh quen thuộc bên dưới để ngồi chung bàn với anh em, nhận thông báo sớm nhất khi cổng mới mở cửa.
          </p>
        </motion.div>

        {/* Social Cards Grid — Smoked Glass + Brand-Tinted Pointer Spotlight, Pointer Cursor Strictly on Links */}
        <motion.div
          variants={communityContainerVariants}
          initial={prefersReduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {SOCIAL_CHANNELS.map((item) => (
            <motion.div
              key={item.name}
              variants={communityCardVariants}
              className="h-full"
            >
              <SpotlightGlassCard
                spotlight
                spotlightRgb={item.spotlightRgb}
                hoverBorderColor={item.hoverBorderColor}
                hoverLift
                className="h-full rounded-2xl p-6 sm:p-7 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <div className="p-3 bg-white/[0.05] rounded-xl border border-white/12 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:transform-none">
                      {item.icon}
                    </div>
                    <span className="text-[10px] font-display font-bold text-slate-200 bg-white/[0.05] border border-white/12 px-2.5 py-1 rounded-md uppercase tracking-wider whitespace-nowrap shrink-0">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-[#F5EFE4] group-hover:text-[#F5A623] transition-colors duration-200">
                    {item.name}
                  </h3>
                  <div className="text-xs font-mono text-[#7CE4F4] font-semibold mt-1 mb-3">
                    {item.handle}
                  </div>
                  <p className="text-xs sm:text-sm font-body text-slate-200/95 leading-relaxed mb-7">
                    {item.description}
                  </p>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group/cta w-full py-3.5 px-4 rounded-xl ${item.btnStyle} font-display font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 whitespace-nowrap transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B101E]`}
                >
                  <span>{item.cta}</span>
                  <ExternalLink className="w-4 h-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-[2.5px] group-hover/cta:-translate-y-[2.5px]" />
                </a>
              </SpotlightGlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Grounded Community Principle Banner */}
        <motion.div
          variants={editorialFadeVariants}
          initial={prefersReduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-10"
        >
          <SpotlightGlassCard
            variant="roadmap"
            spotlight={false}
            hoverLift={false}
            className="rounded-2xl p-5 sm:p-6"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/12 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm sm:text-base font-display font-bold text-[#F5EFE4]">
                    Nơi mấy ông chú mê game cũ tụ họp — Sạch, Văn Minh &amp; Phi Lợi Nhuận
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 mt-0.5 font-body">
                    Không spam, không bán hàng, không quảng cáo làm phiền — chỉ có ký ức và tình anh em.
                  </p>
                </div>
              </div>

              <span className="text-xs font-mono font-bold text-[#F5A623] bg-[#F5A623]/10 px-3.5 py-1.5 rounded-lg border border-[#F5A623]/25 whitespace-nowrap">
                #QuanGameXom
              </span>
            </div>
          </SpotlightGlassCard>
        </motion.div>
      </div>
    </section>
  );
};
