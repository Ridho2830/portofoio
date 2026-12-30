'use client';

import type { HeadlineSegment } from '@/data/content';
import { REVEAL_VIEWPORT, STAGGER_STEP, STUDIO_EASE } from '@/lib/motion';
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

export function RenderSegments({ segments }: { segments: readonly HeadlineSegment[] }) {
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

interface FadeUpProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Standard section reveal per spec:
 * opacity 0 -> 1, translateY 24px -> 0, duration 0.8s, ease [0.22, 1, 0.36, 1], trigger once at 20% in view.
 */
export function FadeUp({ children, className, delay = 0 }: FadeUpProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{
        duration: 0.8,
        delay,
        ease: STUDIO_EASE
      }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
}

export function StaggerGroup({
  children,
  className,
  delayChildren = 0
}: StaggerGroupProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: STAGGER_STEP,
            delayChildren
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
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
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            ease: STUDIO_EASE
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
}
