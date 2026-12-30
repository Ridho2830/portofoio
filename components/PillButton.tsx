'use client';

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useRef, type MouseEvent } from 'react';
import { ArrowRightIcon } from './Icons';

interface PillButtonProps {
  href: string;
  label: string;
  variant?: 'primary' | 'secondary';
  magnetic?: boolean;
  download?: boolean;
  external?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

/**
 * PillButton per spec:
 * - radius: 999px
 * - Hover effect where fill slides in from the bottom (`translate-y-full -> translate-y-0`)
 * - Arrow icon shifts 4px right (`group-hover:translate-x-1`)
 * - Subtle magnetic effect on primary CTAs (desktop fine-pointer only)
 * - Strictly WCAG AA+ contrast in both resting and hover states.
 */
export function PillButton({
  href,
  label,
  variant = 'primary',
  magnetic = false,
  download = false,
  external = false,
  size = 'md',
  className = '',
  onClick
}: PillButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(my, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!magnetic || prefersReducedMotion) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mx.set((e.clientX - cx) * 0.22);
    my.set((e.clientY - cy) * 0.22);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const sizeClasses =
    size === 'sm'
      ? 'px-5 py-2.5 text-sm'
      : size === 'lg'
        ? 'px-8 py-4 text-base'
        : 'px-6 py-3.5 text-sm md:text-[15px]';

  const baseClasses =
    variant === 'primary'
      ? 'bg-accent text-[#0A0A0B] border border-accent hover:text-[#0A0A0B]'
      : 'bg-surface text-primary border border-line hover:border-accent/60 hover:text-[#0A0A0B]';

  const slideFillColor =
    variant === 'primary' ? 'bg-primary' : 'bg-accent';

  return (
    <motion.div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        magnetic && !prefersReducedMotion
          ? { x: springX, y: springY }
          : undefined
      }
      className="inline-block"
    >
      <a
        href={href}
        onClick={onClick}
        download={download || undefined}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-medium transition-colors duration-300 ${sizeClasses} ${baseClasses} ${className}`}
      >
        {/* Sliding bottom-up fill */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 translate-y-full rounded-full transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 ${slideFillColor}`}
        />

        <span className="relative z-10">{label}</span>
        <ArrowRightIcon className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-focus-visible:translate-x-1" />
      </a>
    </motion.div>
  );
}
