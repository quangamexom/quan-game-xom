import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { SOCIAL_CHANNELS } from '../../data/socialChannels';
import { SocialChannelIcon } from '../SocialIcons';
import { NAV_INDICATOR_SPRING } from './motionConfig';

interface LandingNavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home-section', category: 'HOME', label: 'Trang Chủ' },
  { id: 'story-section', category: 'STORY', label: 'Bản Sắc Quán' },
  { id: 'roadmap-section', category: 'ROADMAP', label: 'Lộ Trình' },
  { id: 'community-section', category: 'COMMUNITY', label: 'Cộng Đồng' },
];

export const LandingNavbar: React.FC<LandingNavbarProps> = ({
  activeSection,
  onNavigate,
}) => {
  const [isCondensed, setIsCondensed] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.0005,
  });

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 40;
      setIsCondensed((prev) => (prev === next ? prev : next));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Zero-CLS spacer matching initial header height */}
      <div className="h-16 sm:h-[74px] shrink-0" aria-hidden="true" />

      <header
        className={`fixed top-0 inset-x-0 z-50 qgx-glass-nav ${
          isCondensed ? 'is-scrolled' : ''
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 flex items-center justify-between gap-2 lg:gap-4 transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isCondensed ? 'h-14 sm:h-[62px]' : 'h-16 sm:h-[74px]'
          }`}
        >
          {/* Brand Logo V2 */}
          <button
            type="button"
            onClick={() => onNavigate('home-section')}
            className="flex items-center gap-2 lg:gap-3 group cursor-pointer text-left shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B15] rounded-xl"
          >
            <div
              className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:-rotate-1 ${
                isCondensed
                  ? 'w-8 h-8 lg:w-10 lg:h-10'
                  : 'w-9 h-9 lg:w-12 lg:h-12'
              }`}
            >
              <img
                src="/assets/landing/logo-v2.png"
                alt="Logo Quán Game Xóm V2"
                className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
              />
            </div>

            <div className="flex flex-col">
              <span className="font-anton text-base lg:text-xl tracking-wide text-[#F5EFE4] leading-tight whitespace-nowrap">
                QUÁN GAME <span className="text-[#F5A623]">XÓM</span>
              </span>
              <span
                className={`hidden lg:block text-[11px] font-body text-slate-300 whitespace-nowrap transition-[opacity,max-height,margin] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${
                  isCondensed ? 'max-h-0 opacity-0 mt-0' : 'max-h-5 opacity-100 mt-0.5'
                }`}
              >
                Quán beer của game thủ trên Internet
              </span>
            </div>
          </button>

          {/* Center Navigation */}
          <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.category;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-2 lg:px-3.5 py-2 rounded-lg font-display text-[11px] lg:text-sm font-bold uppercase tracking-normal lg:tracking-wider whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B15] ${
                    isActive
                      ? 'text-[#F5A623]'
                      : 'text-slate-200 hover:text-[#F5EFE4]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="qgx-nav-indicator"
                      transition={NAV_INDICATOR_SPRING}
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#F5A623]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Social Quick Links */}
          <div className="flex items-center gap-1 lg:gap-2 shrink-0">
            {SOCIAL_CHANNELS.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={channel.ariaLabel}
                title={channel.title}
                className={`w-7 h-7 lg:w-9 lg:h-9 rounded-full bg-white/[0.05] text-slate-200 border border-white/12 flex items-center justify-center transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] ${channel.iconHoverClass}`}
              >
                <SocialChannelIcon
                  id={channel.id}
                  className="w-3.5 h-3.5 lg:w-4 lg:h-4"
                  variant="compact"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Smooth Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#F5A623] via-[#F7C768] to-[#22D3EE]"
        />
      </header>
    </>
  );
};
