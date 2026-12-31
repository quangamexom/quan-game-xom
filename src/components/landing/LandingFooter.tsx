import React from 'react';
import { SOCIAL_CHANNELS } from '../../data/socialChannels';
import { SocialChannelIcon } from '../SocialIcons';

export const LandingFooter: React.FC = () => {
  return (
    <footer className="bg-[#050810] border-t border-white/[0.08] text-slate-400 text-xs py-14 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center space-y-6">
        {/* Official Logo V2 */}
        <div className="flex items-center gap-3">
          <img
            src="/assets/landing/logo-v2.png"
            alt="Logo Quán Game Xóm V2"
            className="w-12 h-12 object-contain"
          />
          <div className="text-left">
            <div className="font-anton text-2xl tracking-wide text-[#F5EFE4] leading-tight">
              QUÁN GAME <span className="text-[#F5A623]">XÓM</span>
            </div>
            <div className="text-xs font-body text-slate-400 mt-0.5">
              Quán beer của game thủ trên Internet
            </div>
          </div>
        </div>

        {/* Handwritten Signature */}
        <img
          src="/assets/landing/signature-qgx-light.png"
          alt="Chữ ký Quán Game Xóm"
          className="w-40 h-auto object-contain opacity-65 select-none pointer-events-none"
        />

        {/* Social Links */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          {SOCIAL_CHANNELS.map((channel) => (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 flex items-center justify-center transition-[background-color,border-color,color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] ${channel.iconHoverClass}`}
              aria-label={channel.ariaLabel}
              title={channel.title}
            >
              <SocialChannelIcon id={channel.id} className="w-4 h-4" variant="compact" />
            </a>
          ))}
        </div>

        <div className="pt-5 w-full border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-body text-slate-400">
          <span>© 2026 Quán Game Xóm — Quán game đầu ngõ của những gã U40.</span>
          <span className="italic text-slate-400">
            Kể cho vui thôi, đừng có tin hết – Quán Game Xóm.
          </span>
        </div>
      </div>
    </footer>
  );
};
