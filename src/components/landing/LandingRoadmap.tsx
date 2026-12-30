import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Users, Wrench, Globe, ShieldCheck } from 'lucide-react';
import {
  EASE_PREMIUM,
  VIEWPORT_ONCE,
  editorialFadeVariants,
  roadmapCardVariants,
  roadmapContainerVariants,
} from './motionConfig';
import { SpotlightGlassCard } from './SpotlightGlassCard';

const ROADMAP_PILLARS = [
  {
    step: '01',
    isActive: true,
    status: 'ĐANG HOẠT ĐỘNG',
    statusStyle: 'text-emerald-300 bg-emerald-500/12 border-emerald-500/35',
    icon: Users,
    title: 'Quán Beer Cộng Đồng & Ký Ức',
    description:
      'Điểm tụ họp chính thức của anh em 8x–9x trên Facebook, Telegram và Discord. Cùng đọc bài hồi ký, ôn chuyện tiệm băng cũ và chém gió mỗi tối.',
  },
  {
    step: '02',
    isActive: false,
    status: 'ĐANG XÂY DỰNG',
    statusStyle: 'text-[#F5A623] bg-[#F5A623]/12 border-[#F5A623]/30',
    icon: Wrench,
    title: 'Kho Patch Việt Hóa & Mod',
    description:
      'Đóng gói và chia sẻ riêng tệp patch dịch tiếng Việt cùng các bản mod cộng đồng phi lợi nhuận — hoàn toàn không lưu trữ source game có bản quyền.',
  },
  {
    step: '03',
    isActive: false,
    status: 'DỰ KIẾN',
    statusStyle: 'text-[#7CE4F4] bg-[#22D3EE]/12 border-[#22D3EE]/30',
    icon: Globe,
    title: 'Cổng Chơi Online (BYO\u2011ROM)',
    description:
      'Mở cổng kết nối phòng chơi trực tiếp trên trình duyệt cùng anh em. Người chơi tự chuẩn bị và nạp source game hợp pháp ngay trên thiết bị của mình.',
  },
];

export const LandingRoadmap: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="roadmap-section"
      className="relative py-20 sm:py-28 border-b border-white/[0.08] bg-[#060912]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          variants={editorialFadeVariants}
          initial={prefersReduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div className="max-w-3xl">
            <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#7CE4F4] block mb-2.5">
              ĐỊNH HƯỚNG SÂN CHƠI SẠCH
            </span>
            <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-wide text-[#F5EFE4] leading-[1.16] text-balance">
              LỘ TRÌNH HỆ SINH THÁI{' '}
              <span className="text-[#F5A623]">QUÁN GAME XÓM</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/12 text-xs font-body text-slate-200 self-start lg:self-auto shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Website hiện chỉ là Landing Page — không lưu trữ file game bản quyền</span>
          </div>
        </motion.div>

        {/* 3 Pillar Cards — Darker Smoked Glass (alpha 0.78), NO Pointer Spotlight, 60ms Stagger */}
        <motion.div
          variants={roadmapContainerVariants}
          initial={prefersReduced ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {ROADMAP_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.step}
                variants={roadmapCardVariants}
                className="h-full"
              >
                <SpotlightGlassCard
                  variant="roadmap"
                  spotlight={false}
                  hoverLift
                  topAccentColor={
                    pillar.isActive ? 'rgba(52, 211, 153, 0.75)' : undefined
                  }
                  hoverBorderColor={
                    pillar.isActive
                      ? 'rgba(52, 211, 153, 0.38)'
                      : 'rgba(245, 166, 35, 0.28)'
                  }
                  className={`h-full rounded-2xl p-6 sm:p-7 group ${
                    pillar.isActive ? 'border-emerald-500/28' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={VIEWPORT_ONCE}
                        transition={{
                          duration: 0.42,
                          delay: 0.1 + idx * 0.06,
                          ease: EASE_PREMIUM,
                        }}
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center ${
                          pillar.isActive
                            ? 'bg-emerald-500/12 border-emerald-500/30 text-emerald-300'
                            : 'bg-white/[0.05] border-white/12 text-[#F5EFE4]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>

                      <span
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-[10px] font-display font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-md border ${pillar.statusStyle}`}
                      >
                        {pillar.isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        )}
                        {pillar.status}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-slate-400 font-bold mb-1.5">
                      GIAI ĐOẠN {pillar.step}
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#F5EFE4] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-body text-slate-200/95 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </SpotlightGlassCard>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
