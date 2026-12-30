'use client';

import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  to: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
  className?: string;
}

/**
 * Progressive-enhancement CountUp:
 * - Initial SSR HTML and no-JS state render the real number (`to`), never `0`.
 * - Honors `prefers-reduced-motion` by keeping `to` static.
 * - On client viewport entry, animates 0 -> `to` once while preserving `aria-label`.
 */
export function CountUp({
  to,
  suffix = '',
  prefix = '',
  durationMs = 900,
  className
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState<number>(to);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion || !isInView || hasAnimated.current) {
      setValue(to);
      return;
    }

    hasAnimated.current = true;
    let rafId = 0;
    const startTime = performance.now();
    setValue(0);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(to);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, to, durationMs, prefersReducedMotion]);

  const fullLabel = `${prefix}${to}${suffix}`;

  return (
    <span
      ref={ref}
      aria-label={fullLabel}
      className={className}
      style={{ fontVariantNumeric: 'tabular-nums' }}
    >
      <span aria-hidden="true">
        {prefix}
        {value}
        {suffix}
      </span>
    </span>
  );
}
