import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { EASE_PREMIUM, MOTION_DURATION, VIEWPORT_ONCE } from './motionConfig';
import { SpotlightGlassCard } from './SpotlightGlassCard';

export interface MascotProfile {
  id: 'chu-quan' | 'tifa';
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  spotlightRgb: string;
  topAccentColor: string;
  hoverBorderColor: string;
  activeBorderColor: string;
  badgeBg: string;
  vibe: string;
  bio: string;
  traits: string[];
  quotes: string[];
}

interface MascotGlassCardProps {
  mascot: MascotProfile;
  index: number;
  currentQuote: string;
  quoteIndex: number;
  isSpeaking: boolean;
  onTap: () => void;
}

export const MascotGlassCard: React.FC<MascotGlassCardProps> = ({
  mascot,
  index,
  currentQuote,
  quoteIndex,
  isSpeaking,
  onTap,
}) => {
  const prefersReduced = useReducedMotion();

  const speechBubbleOverlay = (
    <AnimatePresence mode="wait">
      {isSpeaking && (
        <motion.div
          key={`${mascot.id}-${quoteIndex}`}
          initial={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, y: 4, scale: 0.96 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, y: 3, scale: 0.97 }
          }
          transition={{ duration: MOTION_DURATION.bubble, ease: EASE_PREMIUM }}
          className="absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 w-60 sm:w-64 z-30 pointer-events-none origin-bottom"
        >
          <div className="relative bg-[#F5EFE4] text-[#0B1222] text-xs font-body font-semibold px-3.5 py-2.5 rounded-xl shadow-[0_14px_30px_rgba(0,0,0,0.55)] border border-black/10 text-center leading-snug">
            “{currentQuote}”
            <span className="absolute -bottom-1.5 left-1/2 sm:left-[88px] -translate-x-1/2 w-3 h-3 bg-[#F5EFE4] rotate-45 border-r border-b border-black/10" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: MOTION_DURATION.reveal,
        delay: index * 0.08,
        ease: EASE_PREMIUM,
      }}
      className="relative h-full"
    >
      <SpotlightGlassCard
        spotlight
        spotlightRgb={mascot.spotlightRgb}
        topAccentColor={mascot.topAccentColor}
        hoverBorderColor={mascot.hoverBorderColor}
        interactiveRole="button"
        ariaLabel={`Nghe lời thoại của ${mascot.name}`}
        onClick={onTap}
        overlay={speechBubbleOverlay}
        style={isSpeaking ? { borderColor: mascot.activeBorderColor } : undefined}
        className="h-full rounded-3xl p-6 sm:p-8 group active:translate-y-0"
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 sm:gap-7">
          {/* Mascot Cutout Stage (z-10 sits strictly above spotlight so light never washes over face) */}
          <div className="relative w-40 sm:w-44 h-60 sm:h-64 shrink-0 flex items-end justify-center">
            <div className="absolute bottom-1 w-28 h-4 rounded-full bg-black/60 blur-md" />
            <img
              src={mascot.image}
              alt={mascot.imageAlt}
              loading="lazy"
              className="relative z-10 h-full w-auto max-w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] select-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
            />
          </div>

          {/* Mascot Details */}
          <div className="flex-1 text-center sm:text-left space-y-3">
            <span
              className={`inline-block text-[10px] font-display font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-md border ${mascot.badgeBg}`}
            >
              {mascot.role}
            </span>

            <h4 className="font-anton text-2xl sm:text-3xl uppercase tracking-wide leading-[1.15] text-[#F5EFE4]">
              {mascot.name}
            </h4>

            <p className="text-xs font-display font-semibold text-slate-300">
              {mascot.vibe}
            </p>

            <p className="text-xs sm:text-sm font-body text-slate-200/95 leading-relaxed">
              {mascot.bio}
            </p>

            {/* Traits */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              {mascot.traits.map((trait) => (
                <span
                  key={trait}
                  className="text-[11px] font-body text-slate-200 bg-white/[0.05] border border-white/10 px-2.5 py-1 rounded-lg"
                >
                  {trait}
                </span>
              ))}
            </div>

            <div className="pt-1 flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-[#F5A623] group-hover:text-[#F7C768] transition-colors duration-200">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Bấm để nghe thoại</span>
            </div>
          </div>
        </div>
      </SpotlightGlassCard>
    </motion.div>
  );
};
