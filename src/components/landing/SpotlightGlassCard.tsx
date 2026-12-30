import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface SpotlightGlassCardProps {
  children: React.ReactNode;
  /** Optional unclipped overlay anchored directly to the outer card (e.g. speech bubble) */
  overlay?: React.ReactNode;
  className?: string;
  /** Enable local pointer spotlight on fine-pointer hover devices */
  spotlight?: boolean;
  /** RGB triplet string, e.g. "245, 166, 35" */
  spotlightRgb?: string;
  /** Optional subtle top hairline accent color (hex/rgba) */
  topAccentColor?: string;
  /** Subtle hover border accent CSS color */
  hoverBorderColor?: string;
  /** Darker glass alpha variant for Roadmap readability */
  variant?: 'default' | 'roadmap';
  /** Enable 4px lift on hover (desktop fine-pointer only) */
  hoverLift?: boolean;
  /** Optional click/keyboard button props (only pass when card itself is clickable) */
  interactiveRole?: 'button';
  ariaLabel?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

/**
 * Smoked Glass Surface + Local Pointer Spotlight Card (React Bits inspired, zero re-renders).
 * - Clipped .qgx-glass-fx holds the rim & spotlight between glass bg and z-10 content.
 * - Outer element has NO overflow-hidden so speech bubbles and focus rings are never clipped.
 * - Uses direct DOM CSS vars (--spot-x, --spot-y) to avoid React re-renders on pointermove.
 */
export const SpotlightGlassCard: React.FC<SpotlightGlassCardProps> = ({
  children,
  overlay,
  className = '',
  spotlight = false,
  spotlightRgb = '245, 166, 35',
  topAccentColor,
  hoverBorderColor,
  variant = 'default',
  hoverLift = true,
  interactiveRole,
  ariaLabel,
  onClick,
  style,
}) => {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const canTrackRef = useRef(false);

  useEffect(() => {
    if (!spotlight || typeof window === 'undefined') {
      canTrackRef.current = false;
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => {
      canTrackRef.current = mq.matches && !prefersReduced;
      if (!canTrackRef.current && cardRef.current) {
        cardRef.current.dataset.spotActive = 'false';
      }
    };

    sync();
    mq.addEventListener('change', sync);
    return () => {
      mq.removeEventListener('change', sync);
      if (cardRef.current) {
        cardRef.current.dataset.spotActive = 'false';
      }
    };
  }, [spotlight, prefersReduced]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canTrackRef.current || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--spot-x', `${x}px`);
    cardRef.current.style.setProperty('--spot-y', `${y}px`);
    if (cardRef.current.dataset.spotActive !== 'true') {
      cardRef.current.dataset.spotActive = 'true';
    }
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.dataset.spotActive = 'false';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (interactiveRole === 'button' && onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  const cssVars: React.CSSProperties = {
    ...(spotlight ? ({ '--qgx-spot-rgb': spotlightRgb } as React.CSSProperties) : {}),
    ...(hoverBorderColor
      ? ({ '--qgx-card-hover-border': hoverBorderColor } as React.CSSProperties)
      : {}),
    ...style,
  };

  return (
    <div
      ref={cardRef}
      data-spot-active="false"
      onPointerMove={spotlight ? handlePointerMove : undefined}
      onPointerLeave={spotlight ? handlePointerLeave : undefined}
      onClick={onClick}
      role={interactiveRole}
      tabIndex={interactiveRole === 'button' ? 0 : undefined}
      aria-label={ariaLabel}
      onKeyDown={interactiveRole === 'button' ? handleKeyDown : undefined}
      style={cssVars}
      className={`qgx-glass-card ${
        variant === 'roadmap' ? 'qgx-glass-card--roadmap' : ''
      } ${hoverLift ? 'qgx-glass-card--interactive' : ''} ${
        interactiveRole === 'button'
          ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070B15]'
          : 'cursor-default'
      } ${className}`}
    >
      {/* Clipped glass rim & pointer spotlight layer (strictly beneath z-10 content) */}
      <div className="qgx-glass-fx" aria-hidden="true">
        <div className="qgx-glass-rim" />
        {topAccentColor && (
          <div
            className="absolute top-0 inset-x-6 h-px pointer-events-none"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${topAccentColor} 50%, transparent 100%)`,
            }}
          />
        )}
        {spotlight && <div className="qgx-spotlight-layer" />}
      </div>

      {/* Unclipped overlay (e.g. floating speech bubble above card edge) */}
      {overlay}

      {/* Content sits strictly above glass/spotlight layer (sharp text & mascot faces) */}
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
};
