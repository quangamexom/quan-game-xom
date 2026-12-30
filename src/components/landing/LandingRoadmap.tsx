import React from 'react';
import { motion } from 'motion/react';
import { Users, Wrench, Globe, ShieldCheck } from 'lucide-react';
import {
  VIEWPORT_ONCE,
  fadeUpVariants,
  staggerCardVariants,
  staggerContainerVariants,
} from './motionConfig';

const ROADMAP_PILLARS = [
  {
    step: '01',
    status: 'ĐANG HOẠT ĐỘNG',
    statusStyle: 'text-emerald-300 bg-emerald-500/12 border-emerald-500/30',
    icon: Users,
    title: 'Quán Beer Cộng Đồng & Ký Ức',
    description:
      'Điểm tụ họp chính thức của anh em 8x–9x trên Facebook, Telegram và Discord. Cùng đọc bài hồi ký, ôn chuyện tiệm băng cũ và chém gió mỗi tối.',
  },
  {
    step: '02',
    status: 'SẮP RA MẮT',
    statusStyle: 'text-[#F5A623] bg-[#F5A623]/12 border-[#F5A623]/30',
    icon: Wrench,
    title: 'Kho Patch Việt Hóa & Mod',
    description:
      'Đóng gói và chia sẻ riêng tệp patch dịch tiếng Việt cùng các bản mod cộng đồng phi lợi nhuận — hoàn toàn không lưu trữ source game có bản quyền.',
  },
  {
    step: '03',
    status: 'SẮP RA MẮT',
    statusStyle: 'text-[#7CE4F4] bg-[#22D3EE]/12 border-[#22D3EE]/30',
    icon: Globe,
    title: 'Cổng Chơi Online (BYO-ROM)',
    description:
      'Mở cổng kết nối phòng chơi trực tiếp trên trình duyệt cùng anh em. Người chơi tự chuẩn bị và nạp source game hợp pháp ngay trên thiết bị của mình.',
  },
];

export const LandingRoadmap: React.FC = () => {
  return (
    <section
      id="roadmap-section"
      className="relative py-20 sm:py-28 border-b border-white/[0.08] bg-[#060912]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-display font-bold uppercase tracking-[0.18em] text-[#7CE4F4] block mb-2.5">
              ĐỊNH HƯỚNG SÂN CHƠI SẠCH
            </span>
            <h2 className="font-anton text-3xl sm:text-5xl uppercase tracking-wide text-[#F5EFE4] leading-[1.08]">
              LỘ TRÌNH HỆ SINH THÁI{' '}
              <span className="text-[#F5A623]">QUÁN GAME XÓM</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-body text-slate-300 self-start lg:self-auto">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Website hiện chỉ là Landing Page — không lưu trữ file game bản quyền</span>
          </div>
        </motion.div>

        {/* 3 Pillar Cards */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {ROADMAP_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.step}
                variants={staggerCardVariants}
                className="qgx-surface qgx-surface-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#F5EFE4]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[10px] font-display font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-md border ${pillar.statusStyle}`}
                    >
                      {pillar.status}
                    </span>
                  </div>

                  <div className="text-xs font-mono text-slate-500 font-bold mb-1.5">
                    GIAI ĐOẠN {pillar.step}
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#F5EFE4] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-body text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
