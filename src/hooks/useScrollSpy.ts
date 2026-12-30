import { useState, useEffect, useRef, useCallback } from 'react';

export interface SectionConfig {
  id: string;
  category: string;
}

export function useScrollSpy(
  sections: SectionConfig[],
  offset: number = 130
) {
  const [activeCategory, setActiveCategory] = useState<string>(sections[0]?.category || 'HOME');
  const isProgrammaticScroll = useRef<boolean>(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const unlockProgrammaticScroll = useCallback(() => {
    isProgrammaticScroll.current = false;
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Skip updates during programmatic scroll so header underline glides cleanly to target
      if (isProgrammaticScroll.current) return;

      const scrollY = window.scrollY;

      // Top of page
      if (scrollY < 100) {
        if (sections[0]) {
          setActiveCategory(sections[0].category);
        }
        return;
      }

      // Near bottom of page -> highlight last section cleanly
      const distanceToBottom =
        document.documentElement.scrollHeight - (window.innerHeight + scrollY);
      if (distanceToBottom <= 48 && sections.length > 0) {
        setActiveCategory(sections[sections.length - 1].category);
        return;
      }

      // Check sections from bottom to top
      for (let i = sections.length - 1; i >= 0; i--) {
        const { id, category } = sections[i];
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom > 80) {
            setActiveCategory(category);
            break;
          }
        }
      }
    };

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    // Never hijack user scroll: immediately yield if the user scrolls manually
    const onUserInterrupt = () => {
      if (isProgrammaticScroll.current) {
        unlockProgrammaticScroll();
      }
    };

    const onKeyInterrupt = (e: KeyboardEvent) => {
      if (
        isProgrammaticScroll.current &&
        ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)
      ) {
        unlockProgrammaticScroll();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onUserInterrupt, { passive: true });
    window.addEventListener('touchstart', onUserInterrupt, { passive: true });
    window.addEventListener('keydown', onKeyInterrupt, { passive: true });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onUserInterrupt);
      window.removeEventListener('touchstart', onUserInterrupt);
      window.removeEventListener('keydown', onKeyInterrupt);
      unlockProgrammaticScroll();
    };
  }, [sections, offset, unlockProgrammaticScroll]);

  // Native smooth scroll (respects prefers-reduced-motion, zero scroll hijacking)
  const scrollToCategory = useCallback(
    (category: string) => {
      setActiveCategory(category);
      isProgrammaticScroll.current = true;

      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

      const headerOffset = 68; // condensed sticky header (62px) + breathing room

      if (!prefersReduced) {
        window.addEventListener('scrollend', unlockProgrammaticScroll, { once: true });
      }

      if (category === 'HOME') {
        window.scrollTo({ top: 0, behavior });
      } else {
        const matched = sections.find((s) => s.category === category);
        if (matched) {
          const el = document.getElementById(matched.id);
          if (el) {
            const elementPosition = el.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = Math.max(0, elementPosition - headerOffset);
            window.scrollTo({ top: offsetPosition, behavior });
          }
        }
      }

      if (prefersReduced) {
        unlockProgrammaticScroll();
      } else {
        // Fallback unlock if scrollend doesn't fire (e.g. already at target or unsupported browser)
        scrollTimeoutRef.current = setTimeout(() => {
          isProgrammaticScroll.current = false;
          scrollTimeoutRef.current = null;
        }, 1000);
      }
    },
    [sections, unlockProgrammaticScroll]
  );

  return {
    activeCategory,
    setActiveCategory,
    scrollToCategory,
  };
}
