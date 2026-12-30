'use client';

import {
  FadeUp,
  RenderSegments,
  StaggerGroup,
  StaggerItem
} from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT } from '@/data/content';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring
} from 'framer-motion';
import { useRef } from 'react';

export function Process() {
  const { process } = PORTFOLIO_CONTENT;
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-t border-line py-24 md:py-36"
    >
      <div className="studio-container">
        <FadeUp>
          <SectionLabel text={process.label} />
        </FadeUp>

        <FadeUp delay={0.08} className="mt-4">
          <h2
            id="process-heading"
            className="max-w-3xl font-serif text-[clamp(2.5rem,5vw,4.75rem)] leading-[1.05] tracking-[-0.024em] text-primary"
          >
            <RenderSegments segments={process.heading} />
          </h2>
        </FadeUp>

        <div ref={timelineRef} className="relative mt-16 md:mt-22">
          {/* Desktop Horizontal Progress Rail */}
          <div
            aria-hidden="true"
            className="relative mb-10 hidden h-[1px] w-full bg-line lg:block"
          >
            <motion.div
              style={
                prefersReducedMotion ? { scaleX: 1 } : { scaleX: smoothProgress }
              }
              className="absolute inset-0 origin-left bg-accent will-change-transform"
            />
          </div>

          {/* Mobile Vertical Progress Rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[1px] bg-line lg:hidden"
          >
            <motion.div
              style={
                prefersReducedMotion ? { scaleY: 1 } : { scaleY: smoothProgress }
              }
              className="absolute inset-0 origin-top bg-accent will-change-transform"
            />
          </div>

          <StaggerGroup className="grid grid-cols-1 gap-10 pl-8 lg:grid-cols-4 lg:gap-8 lg:pl-0">
            {process.steps.map((step) => (
              <StaggerItem key={step.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-8 flex h-4 w-4 items-center justify-center rounded-full border border-accent bg-bg lg:hidden"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>

                <span
                  aria-hidden="true"
                  className="mb-5 hidden h-2.5 w-2.5 rounded-full bg-accent lg:inline-block"
                />

                <p className="mono-motif text-accent">{step.week}</p>

                <h3 className="mt-3 font-serif text-3xl text-primary">
                  {step.title}
                </h3>

                <p className="mt-3 text-base leading-[1.6] text-muted">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
