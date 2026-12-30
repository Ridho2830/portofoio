'use client';

import { CaseStudyModal } from '@/components/CaseStudyModal';
import { CountUp } from '@/components/CountUp';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/Icons';
import { FadeUp, RenderSegments } from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT, type WorkItem } from '@/data/content';
import { STUDIO_EASE } from '@/lib/motion';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from 'framer-motion';
import Image from 'next/image';
import { useRef, useState } from 'react';

function WorkCard({
  project,
  total,
  reversed,
  onSelect
}: {
  project: WorkItem;
  total: string;
  reversed: boolean;
  onSelect: (item: WorkItem) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start']
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <motion.article
      ref={cardRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: STUDIO_EASE }}
      className="group rounded-[12px] border border-line bg-surface p-6 transition-colors duration-300 hover:border-white/18 md:p-10 lg:p-12"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Text & Stat Column (5 cols) */}
        <div
          className={`flex flex-col justify-between space-y-8 lg:col-span-5 ${
            reversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mono-motif text-accent">
                {project.number} / {total}
              </span>
              <span className="text-white/20" aria-hidden="true">
                ·
              </span>
              <span className="mono-motif">{project.category}</span>
            </div>

            <h3 className="mt-4 font-serif text-[clamp(2rem,3.5vw,3.25rem)] leading-[1.06] tracking-[-0.02em] text-primary">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="text-left transition-colors duration-200 hover:text-accent"
              >
                {project.title}
              </button>
            </h3>

            <p className="mt-1.5 text-xs text-muted">{project.organization}</p>

            <p className="mt-4 text-base leading-[1.6] text-muted md:text-[17px]">
              {project.description}
            </p>

            {/* Tag Pills */}
            <ul
              aria-label={`${project.title} technologies`}
              className="mt-6 flex flex-wrap gap-2"
            >
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line bg-bg/65 px-3.5 py-1 text-xs text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {/* Highlighted Stat + Actions */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6">
            <div>
              <p className="font-serif text-4xl leading-none text-primary md:text-5xl">
                <CountUp
                  to={project.statValue}
                  suffix={project.statSuffix || ''}
                />
              </p>
              <p className="mt-2 text-xs text-muted">{project.statLabel}</p>
            </div>

            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-white/25 hover:text-primary"
                >
                  <span>Live</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-accent" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors group-hover:text-accent"
              >
                <span>Read case study</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-[#0A0A0B]">
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Visual Column (7 cols) with Scroll Parallax & Hover Zoom */}
        <div
          className={`lg:col-span-7 ${
            reversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Open ${project.title} case study`}
            className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[12px] border border-line bg-bg text-left"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { y: parallaxY }}
              className="absolute -inset-5 will-change-transform"
            >
              <div className="relative h-full w-full transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 660px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>

            <div className="pointer-events-none absolute right-4 bottom-4 flex translate-y-2 items-center gap-2 rounded-full border border-white/15 bg-bg/92 px-4 py-2 text-xs font-medium text-primary opacity-0 backdrop-blur-sm transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
              <span>Inspect architecture</span>
              <ArrowRightIcon className="h-3.5 w-3.5 text-accent" />
            </div>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function SelectedWork() {
  const { selectedWork } = PORTFOLIO_CONTENT;
  const [activeProject, setActiveProject] = useState<WorkItem | null>(null);

  return (
    <section
      id="works"
      aria-labelledby="selected-work-heading"
      className="border-t border-line py-24 md:py-36"
    >
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <FadeUp>
              <SectionLabel text={selectedWork.label} />
            </FadeUp>
            <FadeUp delay={0.08} className="mt-4">
              <h2
                id="selected-work-heading"
                className="font-serif text-[clamp(2.5rem,5vw,4.75rem)] leading-[1.05] tracking-[-0.024em] text-primary"
              >
                <RenderSegments segments={selectedWork.heading} />
              </h2>
            </FadeUp>
          </div>

          <FadeUp delay={0.14} className="md:col-span-4">
            <p className="text-sm leading-relaxed text-muted">
              {selectedWork.subheading}
            </p>
          </FadeUp>
        </div>

        <div className="mt-14 space-y-10 md:mt-20 md:space-y-16">
          {selectedWork.items.map((project, index) => (
            <WorkCard
              key={project.slug}
              project={project}
              total={selectedWork.totalFormatted}
              reversed={index % 2 === 1}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
