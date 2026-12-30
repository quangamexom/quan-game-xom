import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import {
  EASE_PREMIUM,
  MOTION_DURATION,
  VIEWPORT_ONCE,
} from './motionConfig';
import { MascotGlassCard, type MascotProfile } from './MascotGlassCard';

const MASCOTS: MascotProfile[] = [
  {
    id: 'chu-quan',
    name: 'Chủ Quán',
    role: 'Chủ Quán Game • Hệ U40/50',
    image: '/assets/landing/mascot-chu-quan.png',
    imageAlt: 'Mascot Chủ Quán Game Xóm — kính đen, áo tanktop Chủ Quán, quần short jeans và dép lào',
    spotlightRgb: '245, 166, 35',
    topAccentColor: 'rgba(245, 166, 35, 0.78)',
    hoverBorderColor: 'rgba(245, 166, 35, 0.42)',
    activeBorderColor: 'rgba(245, 166, 35, 0.48)',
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
    spotlightRgb: '185, 56, 44',
    topAccentColor: 'rgba(212, 91, 79, 0.80)',
    hoverBorderColor: 'rgba(212, 91, 79, 0.46)',
    activeBorderColor: 'rgba(212, 91, 79, 0.52)',
    badgeBg: 'bg-[#B9382C]/22 border-[#E06C5F]/42 text-[#F5B4AC]',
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
      className="relative py-20 sm:py-28 border-b border-white/[0.08] overflow-x-clip"
    >
      {/* Seamless top dissolve from Hero into subtle tavern-grain surface */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#070B15] via-[#070B15]/60 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header — Line-by-line Masked Editorial Reveal (trigger on unclipped h2) */}
        <div className="max-w-3xl mb-14">
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-[0.18em] text-[#F5A623] mb-3"
          >
            <Sparkles className="w-3.5 h-3.5" />
            BẢN SẮC QUÁN GAME XÓM
          </motion.span>

          <motion.h2
            initial={prefersReduced ? 'visible' : 'hidden'}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="font-anton text-3xl sm:text-5xl uppercase tracking-wide text-[#F5EFE4] leading-[1.16]"
          >
            <span className="block overflow-hidden py-[0.12em] -my-[0.12em]">
              <motion.span
                variants={{
                  hidden: { y: '108%' },
                  visible: {
                    y: '0%',
                    transition: { duration: 0.68, delay: 0.04, ease: EASE_PREMIUM },
                  },
                }}
                className="block will-change-transform"
              >
                KHÔNG CHỈ LÀ GAME —
              </motion.span>
            </span>
            <span className="block overflow-hidden py-[0.12em] -my-[0.12em]">
              <motion.span
                variants={{
                  hidden: { y: '108%' },
                  visible: {
                    y: '0%',
                    transition: { duration: 0.7, delay: 0.12, ease: EASE_PREMIUM },
                  },
                }}
                className="block will-change-transform"
              >
                LÀ CẢ MỘT{' '}
                <span className="text-[#F5A623]">GÓC KÝ ỨC ĐẦU NGÕ</span>
              </motion.span>
            </span>
          </motion.h2>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: MOTION_DURATION.reveal, delay: 0.18, ease: EASE_PREMIUM }}
            className="mt-4 text-sm sm:text-base font-body text-slate-200/95 leading-relaxed"
          >
            Quán Game Xóm sinh ra cho những ông chú 8x–9x bận rộn đi làm, lo gia đình nhưng vẫn giữ một góc nhỏ cho tiếng quạt máy CRT, đĩa PS1 trầy xước và những buổi tối tụ họp cười nghiêng ngả cùng anh em.
          </motion.p>
        </div>

        {/* Daytime Sitcom Banner Showcase — Frame Opens 96% -> 100% in 650ms, No Scroll Pinning, Full Text Preserved */}
        <div className="mb-16 sm:mb-20">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.9, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: MOTION_DURATION.banner, ease: EASE_PREMIUM }}
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/12 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.95)] bg-[#0B101D] will-change-transform"
          >
            <motion.img
              src="/assets/landing/banner-nostalgic.webp"
              alt="Quán Game Xóm — Quán game đầu ngõ của những gã trai già"
              loading="lazy"
              initial={prefersReduced ? false : { scale: 1.03 }}
              whileInView={{ scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.78, ease: EASE_PREMIUM }}
              className="w-full h-auto block object-cover will-change-transform"
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070B15]/80 to-transparent pointer-events-none" />
            <div className="absolute bottom-3 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6 flex items-center justify-between text-[11px] sm:text-xs font-display text-[#F5EFE4]/95">
              <span className="px-2.5 py-1 rounded-md bg-[#070B15]/80 border border-white/12 uppercase tracking-wider">
                Không khí xóm game 90s–2000s
              </span>
              <span className="hidden sm:inline font-body text-slate-200">
                Nơi mấy ông chú mê game cũ tụ họp
              </span>
            </div>
          </motion.div>
        </div>

        {/* Mascot Stage: Chủ Quán & Tifa (Smoked Glass + Local Pointer Spotlight, Zero 3D Tilt) */}
        <div className="relative">
          {/* Wide, ultra-soft static warm ambient wash (3-5% opacity) behind Smoked Glass cards */}
          <div
            aria-hidden="true"
            className="absolute -inset-x-8 -inset-y-6 pointer-events-none qgx-ambient-wash-warm"
          />

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.56, ease: EASE_PREMIUM }}
            className="relative z-10 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2"
          >
            <div>
              <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#7CE4F4]">
                NHÂN VẬT CẦM TRỊCH QUÁN
              </span>
              <h3 className="font-anton text-2xl sm:text-4xl uppercase tracking-wide text-[#F5EFE4] leading-[1.15] mt-1">
                GẶP CHỦ QUÁN &amp; TIFA
              </h3>
            </div>
            <p className="text-xs sm:text-sm font-body text-slate-300">
              Bấm vào nhân vật để nghe một câu chào đúng chất Quán Game Xóm
            </p>
          </motion.div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-8 pt-12">
            {MASCOTS.map((mascot, index) => (
              <MascotGlassCard
                key={mascot.id}
                mascot={mascot}
                index={index}
                currentQuote={mascot.quotes[quoteIdx[mascot.id] ?? 0]}
                quoteIndex={quoteIdx[mascot.id] ?? 0}
                isSpeaking={activeBubble === mascot.id}
                onTap={() => handleMascotTap(mascot.id, mascot.quotes.length)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
