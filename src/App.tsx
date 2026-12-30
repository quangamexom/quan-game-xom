import React from 'react';
import { MotionConfig } from 'motion/react';
import { useScrollSpy } from './hooks/useScrollSpy';
import { LandingNavbar } from './components/landing/LandingNavbar';
import { LandingHero } from './components/landing/LandingHero';
import { LandingBrandStory } from './components/landing/LandingBrandStory';
import { LandingRoadmap } from './components/landing/LandingRoadmap';
import { LandingCommunity } from './components/landing/LandingCommunity';
import { LandingFooter } from './components/landing/LandingFooter';

// NOTE: Toàn bộ mã nguồn & dữ liệu thư viện game, giả lập, Netplay và API cũ
// vẫn được giữ nguyên trong repo (src/components/, src/data/, src/services/, api/, server.ts)
// để có thể khôi phục khi mở cổng Patch Việt Hóa / BYO-ROM Online sau này.

const LANDING_SECTIONS = [
  { id: 'home-section', category: 'HOME' },
  { id: 'story-section', category: 'STORY' },
  { id: 'roadmap-section', category: 'ROADMAP' },
  { id: 'community-section', category: 'COMMUNITY' },
];

export default function App() {
  const { activeCategory, scrollToCategory } = useScrollSpy(LANDING_SECTIONS, 120);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'home-section') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      scrollToCategory('HOME');
      return;
    }

    const target = LANDING_SECTIONS.find((s) => s.id === sectionId);
    if (target) {
      scrollToCategory(target.category);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070B15] text-[#F5EFE4] font-body selection:bg-[#F5A623] selection:text-[#070B15] relative flex flex-col">
        {/* Restrained Tavern Ambient Light Texture (Anti AI-Slop: warm tungsten + subtle CRT tint) */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 qgx-tavern-grain">
          <div className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-[#F5A623]/[0.07] blur-[140px]" />
          <div className="absolute top-[42%] -right-32 w-[480px] h-[480px] rounded-full bg-[#22D3EE]/[0.05] blur-[150px]" />
        </div>

        {/* 1. Navigation + Scroll Progress */}
        <LandingNavbar
          activeSection={activeCategory}
          onNavigate={handleNavigate}
        />

        {/* 2. Main Landing Sections */}
        <main className="relative z-10 flex-1">
          <LandingHero
            onExploreCommunity={() => handleNavigate('community-section')}
            onExploreStory={() => handleNavigate('story-section')}
          />
          <LandingBrandStory />
          <LandingRoadmap />
          <LandingCommunity />
        </main>

        {/* 3. Footer */}
        <LandingFooter />
      </div>
    </MotionConfig>
  );
}
