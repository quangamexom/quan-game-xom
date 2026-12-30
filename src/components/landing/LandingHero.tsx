import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown, ExternalLink, Users } from 'lucide-react';
import { EASE_OUT_EXPO, MOTION_DURATION } from './motionConfig';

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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle cinematic depth parallax (preserves wallpaper colors & framing)
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, prefersReduced ? 1.02 : 1.08]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, prefersReduced ? 1 : 0.35]);

  return (
    <section
      ref={sectionRef}
      id="home-section"
      className="relative min-h-[calc(100vh-74px)] flex items-end lg:items-center overflow-hidden border-b border-white/[0.08]"
    >
      {/* Layer 1 — Ambient: Official Nighttime Legends Wallpaper with Scroll Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <img
          src="/assets/landing/wallpaper-nighttime.webp"
          alt="Không gian Quán Game Xóm về đêm cùng Chủ Quán, Tifa, Cloud, Master Roshi và M. Bison"
          className="w-full h-full object-cover object-[64%_center] sm:object-center"
        />
      </motion.div>

      {/* Preserved-Color Directional Vignette (protects artwork on the right while keeping text crisp on the left) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070B15]/94 via-[#070B15]/74 to-[#070B15]/28 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070B15] via-[#070B15]/30 to-[#070B15]/40 pointer-events-none" />
      <div className="absolute inset-0 crt-scanlines opacity-[0.12] pointer-events-none" />

      {/* Layer 2 — Primary Editorial Hero Block */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-16 sm:py-24 w-full"
      >
        <div className="max-w-2xl space-y-6">
          {/* Brand Identity Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.enter, ease: EASE_OUT_EXPO }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B1222]/85 border border-[#F5A623]/35 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            <span className="text-[11px] sm:text-xs font-display font-bold uppercase tracking-[0.16em] text-[#F5EFE4]">
              Quán game đầu ngõ của những gã U40
            </span>
          </motion.div>

          {/* Headline — QGX Anti AI-Slop Flat Contrast Typography */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.hero, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="space-y-2"
          >
            <h1 className="font-anton text-5xl sm:text-6xl lg:text-[74px] uppercase tracking-wide leading-[1.03] text-[#F5EFE4] drop-shadow-[0_6px_24px_rgba(0,0,0,0.75)]">
              QUÁN GAME <span className="text-[#F5A623]">XÓM</span>
            </h1>
            <p className="font-display font-bold text-lg sm:text-2xl uppercase tracking-wider text-[#7CE4F4]">
              Quán beer của game thủ trên Internet
            </p>
          </motion.div>

          {/* Authentic QGX Story Copy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.enter, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="text-sm sm:text-base lg:text-[17px] font-body text-slate-200/95 leading-relaxed max-w-xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]"
          >
            Nơi mấy ông chú 8x–9x từng lớn lên bên tiệm băng NES, SNES, hàng đĩa PS1 và quán net cỏ LAN ghé ngồi làm ly cà phê đá, ôn lại ký ức tuổi thơ và cười nhẹ sau giờ làm.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.enter, delay: 0.24, ease: EASE_OUT_EXPO }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
          >
            <button
              type="button"
              onClick={onExploreCommunity}
              className="px-6 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#F7B742] active:scale-[0.98] text-[#080C17] font-display font-black text-sm uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-[0_12px_28px_-10px_rgba(245,166,35,0.65)]"
            >
              <Users className="w-4 h-4" />
              <span>Ghé Bàn Cộng Đồng</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <a
              href="https://www.facebook.com/quangamexomreboot/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-[#0D1426]/85 hover:bg-[#15203B] text-[#F5EFE4] font-display font-bold text-sm uppercase tracking-wider border border-white/15 hover:border-[#7CE4F4]/50 backdrop-blur-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Fanpage 45K+ Anh Em</span>
              <ExternalLink className="w-4 h-4 text-[#7CE4F4]" />
            </a>
          </motion.div>

          {/* Compact Trust Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.enter, delay: 0.32, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm font-body text-slate-300"
          >
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
              <strong className="text-[#F5EFE4] font-semibold">45K+</strong> anh em 8x–9x
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7CE4F4]" />
              <strong className="text-[#F5EFE4] font-semibold">100%</strong> phi lợi nhuận & không quảng cáo rác
            </span>
            <button
              type="button"
              onClick={onExploreStory}
              className="text-[#F5A623] hover:text-[#F7C768] font-display font-bold uppercase text-xs tracking-wider underline underline-offset-4 cursor-pointer"
            >
              Gặp Chủ Quán & Tifa ↓
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Official Handwritten QGX Signature — Bottom Right, 65% opacity (QGX Visual Standard v2.4) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.65 }}
        transition={{ duration: 0.8, delay: 0.5, ease: EASE_OUT_EXPO }}
        className="hidden sm:block absolute bottom-6 right-6 lg:bottom-8 lg:right-10 z-10 pointer-events-none select-none"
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
