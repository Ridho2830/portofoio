'use client';

import { CaseStudyModal } from '@/components/CaseStudyModal';
import { CountUp } from '@/components/CountUp';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/Icons';
import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { ProjectMediaPreview } from '@/components/ProjectMediaPreview';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT, type WorkItem } from '@/data/content';
import { useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    finished: Promise<void>;
  };
};

function WorkCard({
  project,
  total,
  index,
  reversed,
  isTransitionSource,
  onSelect
}: {
  project: WorkItem;
  total: string;
  index: number;
  reversed: boolean;
  isTransitionSource: boolean;
  onSelect: (item: WorkItem) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  // Desktop pinned sticky stacking scroll (disabled on small screens <1024px and when reduced motion is preferred)
  const stickyTopPx = 86 + index * 14;

  return (
    <div
      style={
        !prefersReducedMotion ? { top: `${stickyTopPx}px` } : undefined
      }
      className={!prefersReducedMotion ? 'lg:sticky' : ''}
    >
      <article
        style={
          isTransitionSource
            ? { viewTransitionName: 'active-project-card' }
            : undefined
        }
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group rounded-[12px] border border-line border-t-2 border-t-accent-2/75 bg-surface p-6 surface-stack-shadow transition-colors duration-250 hover:border-line-strong hover:border-t-accent-2 md:p-10 lg:p-12"
      >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Text, Role & Proof Column (5 cols) */}
        <div
          className={`flex flex-col justify-between space-y-6 lg:col-span-5 ${
            reversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="mono-motif text-accent">
                {project.number} / {total}
              </span>
              <span className="text-muted/50" aria-hidden="true">
                ·
              </span>
              <span className="mono-motif">{project.category}</span>
            </div>

            <h3 className="mt-4 font-serif text-[clamp(1.95rem,3.4vw,3.15rem)] leading-[1.06] tracking-[-0.02em] text-primary">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="cursor-pointer text-left transition-colors duration-200 hover:text-accent"
              >
                {project.title}
              </button>
            </h3>

            <p className="mt-1.5 text-xs text-muted">
              {project.organization} · {project.year}
            </p>

            <p className="mt-4 text-base leading-[1.6] text-muted">
              {project.description}
            </p>

            {/* Team / Individual Role Field (hidden publicly while starting with TODO) */}
            {project.myRole && !project.myRole.trim().startsWith('TODO') && (
              <p className="mt-3 border-l-2 border-accent-2 pl-3 text-xs leading-relaxed text-muted">
                <strong className="font-medium text-primary">My role:</strong>{' '}
                {project.myRole}
              </p>
            )}

            {/* Tag Pills */}
            <ul
              aria-label={`${project.title} technologies`}
              className="mt-5 flex flex-wrap gap-2"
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

          {/* Verified Metric + Conditional Proof Links + Single Unified Case Study Trigger */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6">
            <div>
              <p className="font-serif text-3xl leading-none text-primary md:text-4xl">
                <CountUp
                  to={project.statValue}
                  suffix={project.statSuffix || ''}
                />
              </p>
              <p className="mt-2 text-xs text-muted">{project.statLabel}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-primary"
                >
                  <span>Live</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-accent" />
                </a>
              )}

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-primary"
                >
                  <span>Repo</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-muted" />
                </a>
              )}

              {project.demoVideo && (
                <a
                  href={project.demoVideo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3.5 py-2 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-primary"
                >
                  <span>Demo</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-accent" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent"
              >
                <span>Read case study</span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-bg transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg">
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Visual Column (7 cols): Image Clip Reveal + Optional Video Hover Preview / Mobile Play */}
        <div
          className={`lg:col-span-7 ${
            reversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <ProjectMediaPreview
            image={project.image}
            imageAlt={project.imageAlt}
            demoVideo={project.demoVideo}
            isCardHovered={isHovered}
            onOpenDetails={() => onSelect(project)}
            title={project.title}
            viewTransitionName={
              isTransitionSource ? 'active-project-media' : undefined
            }
          />
        </div>
      </div>
      </article>
    </div>
  );
}

export function SelectedWork() {
  const { selectedWork } = PORTFOLIO_CONTENT;
  const prefersReducedMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState<WorkItem | null>(null);
  const [transitioningSlug, setTransitioningSlug] = useState<string | null>(
    null
  );
  const [supportsViewTransition, setSupportsViewTransition] = useState(false);

  useEffect(() => {
    const doc = document as DocumentWithViewTransition;
    setSupportsViewTransition(typeof doc.startViewTransition === 'function');
  }, []);

  const canUseViewTransition = supportsViewTransition && !prefersReducedMotion;

  const handleOpenProject = useCallback(
    (project: WorkItem) => {
      const doc = document as DocumentWithViewTransition;
      if (!canUseViewTransition || !doc.startViewTransition) {
        setActiveProject(project);
        return;
      }

      // Stamp the clicked card with viewTransitionName for the "old" snapshot
      flushSync(() => {
        setTransitioningSlug(project.slug);
      });

      // Morph card -> modal in the "new" snapshot (card drops its tag while modal mounts with it)
      doc.startViewTransition(() => {
        flushSync(() => {
          setActiveProject(project);
        });
      });
    },
    [canUseViewTransition]
  );

  const handleCloseProject = useCallback(() => {
    const doc = document as DocumentWithViewTransition;
    if (!canUseViewTransition || !doc.startViewTransition || !activeProject) {
      setActiveProject(null);
      setTransitioningSlug(null);
      return;
    }

    const closingSlug = activeProject.slug;
    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setActiveProject(null);
        setTransitioningSlug(closingSlug);
      });
    });

    transition.finished.finally(() => {
      setTransitioningSlug((current) =>
        current === closingSlug ? null : current
      );
    });
  }, [canUseViewTransition, activeProject]);

  return (
    <section
      id="works"
      aria-labelledby="selected-work-heading"
      className="border-t border-line py-20 md:py-32"
    >
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel text={selectedWork.label} />
            <HeadingReveal className="mt-4">
              <h2
                id="selected-work-heading"
                className="font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.024em] text-primary"
              >
                <RenderSegments segments={selectedWork.heading} />
              </h2>
            </HeadingReveal>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm leading-relaxed text-muted md:text-base">
              {selectedWork.subheading}
            </p>
          </div>
        </div>

        <div className="mt-12 space-y-8 md:mt-16 lg:space-y-16">
          {selectedWork.items.map((project, index) => (
            <WorkCard
              key={project.slug}
              project={project}
              total={selectedWork.totalFormatted}
              index={index}
              reversed={index % 2 === 1}
              isTransitionSource={
                canUseViewTransition &&
                transitioningSlug === project.slug &&
                activeProject?.slug !== project.slug
              }
              onSelect={handleOpenProject}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal
        project={activeProject}
        useNativeViewTransition={canUseViewTransition}
        onClose={handleCloseProject}
      />
    </section>
  );
}
