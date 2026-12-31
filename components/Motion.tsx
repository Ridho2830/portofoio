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

export function HeadingReveal({
  children,
  className,
  immediate = false
}: {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion || immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.01, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: STUDIO_EASE }}
    >
      {children}
    </motion.div>
  );
}
