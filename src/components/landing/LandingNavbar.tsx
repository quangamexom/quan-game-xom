import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Facebook, Send, MessageSquare } from 'lucide-react';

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
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-50 bg-[#070B15]/85 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[74px] flex items-center justify-between gap-4">
        {/* Brand Logo V2 */}
        <button
          type="button"
          onClick={() => onNavigate('home-section')}
          className="flex items-center gap-3 group cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] rounded-xl"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 transition-transform duration-300 ease-out group-hover:scale-105">
            <img
              src="/assets/landing/logo-v2.png"
              alt="Logo Quán Game Xóm V2"
              className="w-full h-full object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
            />
          </div>

          <div className="flex flex-col">
            <span className="font-anton text-lg sm:text-xl tracking-wide text-[#F5EFE4] leading-none">
              QUÁN GAME <span className="text-[#F5A623]">XÓM</span>
            </span>
            <span className="hidden lg:block text-[11px] font-body text-slate-400 mt-1 whitespace-nowrap">
              Quán beer của game thủ trên Internet
            </span>
          </div>
        </button>

        {/* Center Navigation */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.category;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative px-3 lg:px-3.5 py-2 rounded-lg font-display text-xs lg:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] ${
                  isActive
                    ? 'text-[#F5A623]'
                    : 'text-slate-300 hover:text-[#F5EFE4]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="qgx-nav-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#F5A623]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Social Quick Links */}
        <div className="flex items-center gap-2">
          <a
            href="https://www.facebook.com/quangamexomreboot/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook Quán Game Xóm"
            title="Facebook Quán Game Xóm"
            className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-[#1877F2] text-slate-300 hover:text-white border border-white/10 hover:border-[#1877F2] flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a
            href="https://t.me/quangamexomofficial"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram Quán Game Xóm"
            title="Telegram Quán Game Xóm"
            className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-[#229ED9] text-slate-300 hover:text-white border border-white/10 hover:border-[#229ED9] flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </a>
          <a
            href="https://discord.gg/4XG76eeXWp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discord Quán Game Xóm"
            title="Discord Quán Game Xóm"
            className="w-9 h-9 rounded-full bg-white/[0.04] hover:bg-[#5865F2] text-slate-300 hover:text-white border border-white/10 hover:border-[#5865F2] flex items-center justify-center transition-all duration-200 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Subtle Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#F5A623] via-[#F7C768] to-[#22D3EE]"
      />
    </header>
  );
};
