'use client';

import { ArrowUpRightIcon } from '@/components/Icons';
import {
  FadeUp,
  RenderSegments,
  StaggerGroup,
  StaggerItem
} from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { STUDIO_EASE } from '@/lib/motion';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

export function Services() {
  const { services } = PORTFOLIO_CONTENT;
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const activeService = services.items[activeIdx] ?? services.items[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-t border-line py-24 md:py-36"
    >
      <div className="studio-container">
        <FadeUp>
          <SectionLabel text={services.label} />
        </FadeUp>

        <FadeUp delay={0.08} className="mt-4">
          <h2
            id="services-heading"
            className="max-w-3xl font-serif text-[clamp(2.5rem,5vw,4.75rem)] leading-[1.05] tracking-[-0.024em] text-primary"
          >
            <RenderSegments segments={services.heading} />
          </h2>
        </FadeUp>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-18 lg:grid-cols-12 lg:items-center">
          {/* Left 7 Columns: 5 Numbered Service Rows */}
          <StaggerGroup className="divide-y divide-line border-y border-line lg:col-span-7">
            {services.items.map((service, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <StaggerItem key={service.number}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex w-full flex-col gap-3 px-4 py-6 text-left transition-colors duration-250 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:px-5 ${
                      isSelected ? 'bg-surface' : 'bg-transparent hover:bg-surface/50'
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`mono-motif transition-colors duration-200 ${
                          isSelected ? 'text-accent' : 'text-muted'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-3xl ${
                            isSelected
                              ? 'translate-x-1 text-primary'
                              : 'text-primary/85'
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                          {service.description}
                        </p>
                        <p className="mt-2 text-xs text-muted/75">
                          {service.deliverables}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRightIcon
                      className={`hidden h-5 w-5 shrink-0 transition-all duration-300 sm:block ${
                        isSelected
                          ? 'translate-x-0.5 -translate-y-0.5 text-accent opacity-100'
                          : 'text-muted opacity-35'
                      }`}
                    />
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Right 5 Columns: Live Discipline Preview (Desktop) */}
          <div className="relative hidden h-[360px] lg:col-span-5 lg:block">
            <div className="relative h-full w-full overflow-hidden rounded-[12px] border border-line bg-surface">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.number}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 12, scale: 0.985 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -10, scale: 0.985 }
                  }
                  transition={{ duration: 0.35, ease: STUDIO_EASE }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    fill
                    sizes="460px"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
