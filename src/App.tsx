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
  const { activeCategory, scrollToCategory } = useScrollSpy(LANDING_SECTIONS, 130);

  const handleNavigate = (sectionId: string) => {
    const target = LANDING_SECTIONS.find((s) => s.id === sectionId);
    if (target) {
      scrollToCategory(target.category);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#070B15] text-[#F5EFE4] font-body selection:bg-[#F5A623] selection:text-[#070B15] relative flex flex-col">
        {/* Restrained Tavern Ambient Texture (no distinct floating circular blobs) */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 qgx-tavern-grain">
          <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(245,166,35,0.035)_0%,transparent_42%,rgba(34,211,238,0.03)_100%)]" />
        </div>

        {/* 1. Fixed Navigation + Zero-CLS Spacer + Smooth Scroll Progress */}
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
