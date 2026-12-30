import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown, ExternalLink, Users } from 'lucide-react';
import { EASE_EXPO_OUT, EASE_PREMIUM, MOTION_DURATION } from './motionConfig';

interface LandingHeroProps {
  onExploreCommunity: () => void;
  onExploreStory: () => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onExploreCommunity,
  onExploreStory,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [allowParallax, setAllowParallax] = useState(false);

  // Disable parallax on touch/coarse-pointer devices and when prefers-reduced-motion is active
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setAllowParallax(mq.matches && !prefersReduced);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [prefersReduced]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Restrained camera parallax capped strictly under 30px (28px max), 0 on touch/reduced-motion
  const bgY = useTransform(scrollYProgress, [0, 1], [0, allowParallax ? 28 : 0]);

  return (
    <section
      ref={sectionRef}
      id="home-section"
      className="relative min-h-[calc(100vh-74px)] flex items-end lg:items-center overflow-hidden"
    >
      {/* Layer 1 — Official Nighttime Legends Wallpaper: Immediate Display + 1s Camera Settle (1.035 -> 1) */}
      <motion.div
        style={{ y: bgY }}
        className="absolute -top-8 inset-x-0 bottom-0 pointer-events-none will-change-transform"
      >
        <motion.img
          src="/assets/landing/wallpaper-nighttime.webp"
          alt="Không gian Quán Game Xóm về đêm cùng Chủ Quán, Tifa, Cloud, Master Roshi và M. Bison"
          initial={{ scale: prefersReduced ? 1 : 1.035 }}
          animate={{ scale: 1 }}
          transition={{ duration: MOTION_DURATION.hero, ease: EASE_PREMIUM }}
          className="w-full h-full object-cover object-[64%_center] sm:object-center will-change-transform"
        />
      </motion.div>

      {/* Preserved-Color Directional Vignette & Seamless Bottom Dissolve */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070B15]/94 via-[#070B15]/74 to-[#070B15]/28 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070B15] via-[#070B15]/32 to-[#070B15]/38 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-36 sm:h-48 bg-gradient-to-t from-[#070B15] via-[#070B15]/80 to-transparent pointer-events-none" />
      <div className="absolute inset-0 crt-scanlines opacity-[0.12] pointer-events-none" />

      {/* Layer 2 — Primary Editorial Hero Block (immediate visibility & interactivity) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-16 sm:py-24 w-full">
        <div className="max-w-2xl space-y-6">
          {/* Brand Identity Eyebrow */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.04, ease: EASE_PREMIUM }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B1222]/85 border border-[#F5A623]/35"
          >
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            <span className="text-[11px] sm:text-xs font-display font-bold uppercase tracking-[0.16em] text-[#F5EFE4]">
              Quán game đầu ngõ của những gã U40
            </span>
          </motion.div>

          {/* Headline — Masked Phrase Reveal with Generous Vietnamese Diacritic Headroom */}
          <div className="space-y-2">
            <h1 className="font-anton text-5xl sm:text-6xl lg:text-[74px] uppercase tracking-wide leading-[1.16] text-[#F5EFE4] drop-shadow-[0_6px_24px_rgba(0,0,0,0.75)]">
              <span className="inline-block overflow-hidden align-bottom py-[0.14em] -my-[0.14em] mr-[0.22em]">
                <motion.span
                  initial={prefersReduced ? false : { y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.72, delay: 0.08, ease: EASE_PREMIUM }}
                  className="inline-block will-change-transform"
                >
                  QUÁN GAME
                </motion.span>
              </span>
              <span className="inline-block overflow-hidden align-bottom py-[0.14em] -my-[0.14em]">
                <motion.span
                  initial={prefersReduced ? false : { y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.72, delay: 0.165, ease: EASE_PREMIUM }}
                  className="inline-block text-[#F5A623] will-change-transform"
                >
                  XÓM
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.24, ease: EASE_PREMIUM }}
              className="font-display font-bold text-lg sm:text-2xl uppercase tracking-wider text-[#7CE4F4]"
            >
              Quán beer của game thủ trên Internet
            </motion.p>
          </div>

          {/* Authentic QGX Story Copy */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.3, ease: EASE_PREMIUM }}
            className="text-sm sm:text-base lg:text-[17px] font-body text-slate-200/95 leading-relaxed max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]"
          >
            Nơi mấy ông chú 8x–9x từng lớn lên bên tiệm băng NES, SNES, hàng đĩa PS1 và quán net cỏ LAN ghé ngồi làm ly cà phê đá, ôn lại ký ức tuổi thơ và cười nhẹ sau giờ làm.
          </motion.p>

          {/* CTA Row — Solid Gold Primary + Smoked Glass Secondary (immediately usable) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onExploreCommunity}
              className="group px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#F7B742] active:scale-[0.98] text-[#080C17] font-display font-black text-sm uppercase tracking-wider transition-[background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-center gap-2 cursor-pointer shadow-[0_12px_28px_-10px_rgba(245,166,35,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B15]"
            >
              <Users className="w-4 h-4" />
              <span>Ghé Bàn Cộng Đồng</span>
              <ArrowDown className="w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5" />
            </button>

            <a
              href="https://www.facebook.com/quangamexomreboot/"
              target="_blank"
              rel="noopener noreferrer"
              className="group qgx-glass-btn px-6 py-3.5 rounded-xl active:scale-[0.98] text-[#F5EFE4] font-display font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7CE4F4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B15]"
            >
              <span>Fanpage 45K+ Anh Em</span>
              <ExternalLink className="w-4 h-4 text-[#7CE4F4] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2.5px] group-hover:-translate-y-[2.5px]" />
            </a>
          </div>

          {/* Compact Trust Strip */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.36, ease: EASE_PREMIUM }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm font-body text-slate-200"
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
              <strong className="text-[#F5EFE4] font-semibold">45K+</strong> anh em 8x–9x
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7CE4F4]" />
              <strong className="text-[#F5EFE4] font-semibold">100%</strong> phi lợi nhuận &amp; không quảng cáo rác
            </span>
            <button
              type="button"
              onClick={onExploreStory}
              className="text-[#F5A623] hover:text-[#F7C768] font-display font-bold uppercase text-xs tracking-wider underline underline-offset-4 cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded"
            >
              Gặp Chủ Quán &amp; Tifa ↓
            </button>
          </motion.div>
        </div>
      </div>

      {/* Official Handwritten QGX Signature — Left-to-Right Ink Reveal, 65% opacity */}
      <motion.div
        initial={
          prefersReduced
            ? { opacity: 0.65, clipPath: 'inset(0 0% 0 0)' }
            : { opacity: 0.65, clipPath: 'inset(0 100% 0 0)' }
        }
        animate={{ opacity: 0.65, clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 0.85, delay: 0.32, ease: EASE_EXPO_OUT }}
        className="hidden sm:block absolute bottom-7 right-6 lg:bottom-9 lg:right-10 z-10 pointer-events-none select-none"
      >
        <img
          src="/assets/landing/signature-qgx-light.png"
          alt="Chữ ký Quán Game Xóm"
          className="w-36 lg:w-44 h-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        />
      </motion.div>
    </section>
  );
};
