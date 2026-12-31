import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';
import { SOCIAL_CHANNELS } from '../data/socialChannels';
import { SocialChannelIcon } from './SocialIcons';

export const SocialCommunitySection: React.FC = () => {
  return (
    <section className="relative py-14 lg:py-20 bg-[#060812] border-t border-white/10 text-white overflow-hidden">
      {/* Background Neon Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-pink-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-indigo-300 text-xs font-display font-bold uppercase tracking-wider mb-3 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>KẾT NỐI ANH EM GAME THỦ</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black uppercase tracking-tight text-white leading-tight">
            LIÊN HỆ & CỘNG ĐỒNG <br />
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-pink-400 bg-clip-text text-transparent text-glow-cyan">
              QUÁN GAME XÓM
            </span>
          </h2>
          <p className="text-slate-200/90 font-body text-sm sm:text-base mt-3 leading-relaxed">
            Không quảng cáo làm phiền - Không rút gọn link rác. Tham gia ngay các kênh chính thức bên dưới để nhận cập nhật mới nhất!
          </p>
        </div>

        {/* Social Cards Grid — 6-col balanced layout (3 top + 2 bottom) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 sm:gap-8">
          {SOCIAL_CHANNELS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className={`relative glass-card rounded-3xl p-6 sm:p-8 backdrop-blur-xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] group ${item.gridSpanClass} ${item.portal.borderColor}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 flex-wrap mb-6">
                  <div className="p-3.5 bg-slate-900/90 rounded-2xl border border-white/10 shadow-inner group-hover:scale-110 transition-transform">
                    <SocialChannelIcon
                      id={item.id}
                      variant="card"
                      className={`w-8 h-8 ${item.portal.iconColorClass}`}
                    />
                  </div>
                  <span className="text-[10px] font-display font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-500/30 px-2.5 py-1 rounded-full uppercase tracking-tag whitespace-nowrap">
                    {item.portal.badge}
                  </span>
                </div>

                <h3 className="text-xl font-display font-black text-white group-hover:text-cyan-300 transition-colors">
                  {item.name}
                </h3>
                <div className="text-xs font-mono text-cyan-400 font-bold mt-1 mb-3">
                  {item.portal.handle}
                </div>
                <p className="text-xs sm:text-sm font-body text-slate-300/90 leading-relaxed mb-6">
                  {item.portal.description}
                </p>
              </div>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.portal.cta} — ${item.name}`}
                className={`w-full py-3.5 px-4 rounded-2xl ${item.portal.btnBg} font-display font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer border border-white/20`}
              >
                <span>{item.portal.cta}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

            </motion.div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 glass-panel border border-emerald-500/40 hover:border-emerald-400/60 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left shadow-[0_0_30px_rgba(16,185,129,0.12)] transition-all">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-300 shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.25)]">
              <ShieldCheck className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-sm font-black text-white flex items-center justify-center sm:justify-start gap-2">
                <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
                  Cam kết 100% Không Quảng Cáo Bẩn
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              </div>
              <div className="text-xs text-slate-300 mt-0.5">Tất cả link tải game tại Quán Game Xóm đều trực tiếp, an toàn và sạch sẽ tuyệt đối.</div>
            </div>
          </div>
          <span className="text-xs font-mono font-black text-emerald-300 bg-emerald-950/80 px-3.5 py-1.5 rounded-xl border border-emerald-500/40 shadow-sm whitespace-nowrap">
            QUÁN GAME XÓM REBOOT 2026
          </span>
        </div>

      </div>
    </section>
  );
};
