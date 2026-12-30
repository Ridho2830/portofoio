'use client';

import type { HeadlineSegment } from '@/data/content';
import { STUDIO_EASE } from '@/lib/motion';
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

export function RenderSegments({
  segments
}: {
  segments: readonly HeadlineSegment[];
}) {
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.italic || seg.accent) {
          return (
            <em
              key={idx}
              className={`font-serif italic ${
                seg.accent ? 'text-accent' : 'text-primary'
              }`}
            >
              {seg.text}
            </em>
          );
        }
        return <span key={idx}>{seg.text}</span>;
      })}
    </>
  );
}

/**
 * Subtle section heading reveal (Effect #3):
 * Used strictly on section titles; bypassed immediately when prefers-reduced-motion is active.
 */
export function HeadingReveal({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.65,
        ease: STUDIO_EASE
      }}
    >
      {children}
    </motion.div>
  );
}
