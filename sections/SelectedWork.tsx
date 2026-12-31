'use client';

import { CaseStudyModal } from '@/components/CaseStudyModal';
import { CountUp } from '@/components/CountUp';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  PauseIcon,
  PlayIcon
} from '@/components/Icons';
import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT, type WorkItem } from '@/data/content';
import { STUDIO_EASE } from '@/lib/motion';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent
} from 'react';
import { flushSync } from 'react-dom';

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    finished: Promise<void>;
  };
};

const BASE_SLIDE_SPEED = 56; // px/sec continuous editorial glide
const HOVER_SLIDE_SPEED = 20; // gentler glide on hover so clicking exact cards is effortless

export function SelectedWork() {
  const { selectedWork } = PORTFOLIO_CONTENT;
  const items = selectedWork.items;
  const totalCount = items.length;
  const prefersReducedMotion = useReducedMotion();

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Animation loop refs (zero React re-renders per frame -> smooth 60fps GPU compositing)
  const offsetRef = useRef<number | null>(null);
  const velocityRef = useRef(BASE_SLIDE_SPEED);
  const isHoveringRef = useRef(false);
  const lockedIndexRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);

  const [lockedIndex, setLockedIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeProject, setActiveProject] = useState<WorkItem | null>(null);
  const [transitioningSlug, setTransitioningSlug] = useState<string | null>(
    null
  );
  const [supportsViewTransition, setSupportsViewTransition] = useState(false);

  useEffect(() => {
    const doc = document as DocumentWithViewTransition;
    setSupportsViewTransition(typeof doc.startViewTransition === 'function');
  }, []);

  // Under prefers-reduced-motion, start stopped cleanly on project 01
  useEffect(() => {
    if (prefersReducedMotion) {
      lockedIndexRef.current = 0;
      isPausedRef.current = true;
      setLockedIndex(0);
      setIsPaused(true);
    }
  }, [prefersReducedMotion]);

  const canUseViewTransition = supportsViewTransition && !prefersReducedMotion;

  const lockToProject = useCallback(
    (index: number) => {
      const normalized = ((index % totalCount) + totalCount) % totalCount;
      lockedIndexRef.current = normalized;
      isPausedRef.current = true;
      setLockedIndex(normalized);
      setIsPaused(true);
    },
    [totalCount]
  );

  // Listen to Quick Command Palette (Cmd+K) focus requests
  useEffect(() => {
    const onFocusProject = (e: Event) => {
      const slug = (e as CustomEvent<{ slug?: string }>).detail?.slug;
      if (!slug) return;
      const idx = items.findIndex((item) => item.slug === slug);
      if (idx !== -1) lockToProject(idx);
    };
    window.addEventListener('portfolio:focus-project', onFocusProject);
    return () =>
      window.removeEventListener('portfolio:focus-project', onFocusProject);
  }, [items, lockToProject]);

  const resumeSliding = useCallback(() => {
    if (prefersReducedMotion) return;
    lockedIndexRef.current = null;
    isPausedRef.current = false;
    setLockedIndex(null);
    setIsPaused(false);
  }, [prefersReducedMotion]);

  const handleOpenProject = useCallback(
    (project: WorkItem, index: number) => {
      // Stop right on the clicked project too
      lockToProject(index);

      const doc = document as DocumentWithViewTransition;
      if (!canUseViewTransition || !doc.startViewTransition) {
        setActiveProject(project);
        return;
      }

      flushSync(() => {
        setTransitioningSlug(project.slug);
      });

      doc.startViewTransition(() => {
        flushSync(() => {
          setActiveProject(project);
        });
      });
    },
    [canUseViewTransition, lockToProject]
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

  // Continuous 60fps parallax sliding + smooth click-to-center lock loop (3-copy seamless track)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const viewport = viewportRef.current;
      const track = trackRef.current;
      const copy0First = cardRefs.current[0];
      const copy1First = cardRefs.current[totalCount];

      if (viewport && track && copy0First && copy1First) {
        const setWidth = copy1First.offsetLeft - copy0First.offsetLeft;
        const viewportWidth = viewport.clientWidth;

        if (setWidth > 0) {
          // Initialize offset at the start of middle copy (copy 1) so left & right always have full buffer
          if (offsetRef.current === null) {
            offsetRef.current = setWidth;
          }

          if (lockedIndexRef.current !== null) {
            // Target card in middle copy (copy 1)
            const targetCard =
              cardRefs.current[totalCount + lockedIndexRef.current];
            if (targetCard) {
              const rawTarget =
                targetCard.offsetLeft +
                targetCard.offsetWidth / 2 -
                viewportWidth / 2;
              const target =
                setWidth + (((rawTarget - setWidth) % setWidth) + setWidth) % setWidth;

              let diff = target - offsetRef.current;
              if (diff > setWidth / 2) diff -= setWidth;
              if (diff < -setWidth / 2) diff += setWidth;

              if (prefersReducedMotion || Math.abs(diff) < 0.35) {
                offsetRef.current = target;
              } else {
                const factor = 1 - Math.exp(-8.5 * dt);
                let nextOffset = offsetRef.current + diff * factor;
                while (nextOffset < setWidth) nextOffset += setWidth;
                while (nextOffset >= setWidth * 2) nextOffset -= setWidth;
                offsetRef.current = nextOffset;
              }
            }
            velocityRef.current = 0;
          } else if (!isPausedRef.current && !prefersReducedMotion) {
            const targetSpeed = isHoveringRef.current
              ? HOVER_SLIDE_SPEED
              : BASE_SLIDE_SPEED;
            velocityRef.current +=
              (targetSpeed - velocityRef.current) * (1 - Math.exp(-6 * dt));
            let nextOffset = offsetRef.current + velocityRef.current * dt;
            while (nextOffset >= setWidth * 2) nextOffset -= setWidth;
            while (nextOffset < setWidth) nextOffset += setWidth;
            offsetRef.current = nextOffset;
          }

          const currentOffset = offsetRef.current;
          track.style.transform = `translate3d(${-currentOffset.toFixed(2)}px, 0, 0)`;

          // Apply real-time horizontal parallax depth to each visible project screenshot
          const halfSpan = Math.max(viewportWidth * 0.55, 1);
          const totalRendered = totalCount * 3;
          for (let i = 0; i < totalRendered; i++) {
            const cardEl = cardRefs.current[i];
            const mediaEl = mediaRefs.current[i];
            if (!cardEl || !mediaEl) continue;

            if (prefersReducedMotion) {
              mediaEl.style.transform = 'none';
              continue;
            }

            const cardCenter =
              cardEl.offsetLeft + cardEl.offsetWidth / 2 - currentOffset;
            const normalized = Math.max(
              -1.2,
              Math.min(1.2, (cardCenter - viewportWidth / 2) / halfSpan)
            );
            const shiftX = -normalized * 26;
            mediaEl.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0) scale(1.12)`;
          }
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, totalCount]);

  const handleCardClick = (project: WorkItem, index: number) => {
    if (lockedIndex === index) {
      // Already stopped on this exact card -> open full case study
      handleOpenProject(project, index);
    } else {
      // Sliding or focused elsewhere -> stop and lock dead-center right on this card
      lockToProject(index);
    }
  };

  const handleStep = (delta: number) => {
    const baseIndex = lockedIndex ?? 0;
    lockToProject(baseIndex + delta);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 45) {
      handleStep(deltaX < 0 ? 1 : -1);
    }
  };

  const focusedProject = lockedIndex !== null ? items[lockedIndex] : null;

  const renderCard = (project: WorkItem, index: number, copyIndex: 0 | 1 | 2) => {
    const refIdx = copyIndex * totalCount + index;
    const isClone = copyIndex !== 1;
    const isLockedCard = lockedIndex === index;
    const isTransitionSource =
      !isClone &&
      canUseViewTransition &&
      transitioningSlug === project.slug &&
      activeProject?.slug !== project.slug;

    const cardClassName = `group relative flex w-[85vw] max-w-[440px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[10px] border bg-surface transition-all duration-300 sm:w-[470px] sm:max-w-none lg:w-[540px] ${
      isLockedCard
        ? 'border-accent-2 surface-stack-shadow ring-1 ring-accent/40'
        : 'border-line surface-card-shadow hover:border-line-strong'
    }`;

    const displayHost = project.liveUrl
      ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
      : `system://${project.slug}`;

    const cardInner = (
      <>
        {/* Deployment / Browser Window Chrome Header */}
        <div className="flex items-center justify-between gap-2 border-b border-line bg-surface-elevated px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full ${
                project.liveUrl ? 'bg-live' : 'bg-accent'
              }`}
            />
            <span className="truncate font-mono text-[11px] text-muted">
              {displayHost}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="font-mono text-[10px] text-muted">
              {project.number}/{selectedWork.totalFormatted}
            </span>
            <span
              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                isLockedCard
                  ? 'border-accent bg-accent text-accent-fg font-medium'
                  : project.liveUrl
                    ? 'border-line bg-bg text-live'
                    : 'border-line bg-bg text-accent'
              }`}
            >
              {isLockedCard ? 'FOCUSED' : project.liveUrl ? 'LIVE' : 'SYSTEM'}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          {/* Parallax Clipped Screenshot Viewport */}
          <motion.div
            style={
              isTransitionSource
                ? { viewTransitionName: 'active-project-media' }
                : undefined
            }
            initial={
              prefersReducedMotion || isClone
                ? false
                : { clipPath: 'inset(10% 0% 0% 0% round 8px)', opacity: 0.25 }
            }
            whileInView={
              isClone
                ? undefined
                : { clipPath: 'inset(0% 0% 0% 0% round 8px)', opacity: 1 }
            }
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: STUDIO_EASE }}
            className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-line bg-bg"
          >
            <div
              ref={(el) => {
                mediaRefs.current[refIdx] = el;
              }}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src={project.image}
                alt={isClone ? '' : project.imageAlt}
                fill
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 470px, 540px"
                className="object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Project Copy & Metadata */}
          <div className="mt-5 flex flex-1 flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="mono-motif truncate">{project.category}</span>
                <span className="font-mono text-[11px] text-muted">
                  {project.year}
                </span>
              </div>

              {isClone ? (
                <p className="mt-2 font-display text-xl font-semibold leading-[1.15] tracking-[-0.02em] text-primary sm:text-2xl">
                  {project.title}
                </p>
              ) : (
                <h3 className="mt-2 font-display text-xl font-semibold leading-[1.15] tracking-[-0.02em] text-primary transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                  {project.title}
                </h3>
              )}

              <p className="mt-1 font-mono text-[11px] text-muted">
                {project.organization}
              </p>

              <p className="mt-3 line-clamp-2 text-sm leading-[1.6] text-muted">
                {project.description}
              </p>

              <ul
                aria-label={isClone ? undefined : `${project.title} technologies`}
                className="mt-4 flex flex-wrap gap-1.5"
              >
                {project.tags.slice(0, 4).map((tag) => (
                  <li
                    key={tag}
                    className="rounded-[6px] border border-line bg-bg px-2.5 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Metric + Direct Actions */}
            <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-4">
              <div>
                <p className="font-display text-xl font-semibold leading-none text-primary">
                  {isClone ? (
                    <span className="tabular-nums">
                      {project.statValue}
                      {project.statSuffix || ''}
                    </span>
                  ) : (
                    <CountUp
                      to={project.statValue}
                      suffix={project.statSuffix || ''}
                    />
                  )}
                </p>
                <p className="mt-1 font-mono text-[10.5px] text-muted">
                  {project.statLabel}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isClone ? -1 : undefined}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-[8px] border border-line bg-bg px-2.5 py-1.5 font-mono text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:text-primary"
                  >
                    <span>Live</span>
                    <ArrowUpRightIcon className="h-3 w-3 text-live" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isClone ? -1 : undefined}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded-[8px] border border-line bg-bg px-2.5 py-1.5 font-mono text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:text-primary"
                  >
                    <span>Repo</span>
                    <ArrowUpRightIcon className="h-3 w-3 text-muted" />
                  </a>
                )}

                <button
                  type="button"
                  tabIndex={isClone ? -1 : undefined}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenProject(project, index);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border border-accent bg-accent px-3 py-1.5 font-mono text-[11px] font-semibold text-accent-fg transition-colors hover:border-primary hover:bg-primary hover:text-primary-fg"
                >
                  <span>{isLockedCard ? 'Case study' : 'Inspect'}</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );

    if (isClone) {
      return (
        <div
          key={`${copyIndex}-${project.slug}`}
          ref={(el) => {
            cardRefs.current[refIdx] = el;
          }}
          aria-hidden="true"
          onClick={() => handleCardClick(project, index)}
          className={cardClassName}
        >
          {cardInner}
        </div>
      );
    }

    return (
      <article
        key={`${copyIndex}-${project.slug}`}
        ref={(el) => {
          cardRefs.current[refIdx] = el;
        }}
        onClick={() => handleCardClick(project, index)}
        style={
          isTransitionSource
            ? { viewTransitionName: 'active-project-card' }
            : undefined
        }
        className={cardClassName}
      >
        {cardInner}
      </article>
    );
  };

  return (
    <section
      id="works"
      aria-labelledby="selected-work-heading"
      className="border-t border-line py-20 md:py-32"
    >
      {/* Header + Reel Controls */}
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel text={selectedWork.label} />
            <HeadingReveal className="mt-4">
              <h2
                id="selected-work-heading"
                className="font-display text-[clamp(2rem,4.4vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.028em] text-primary"
              >
                <RenderSegments segments={selectedWork.heading} />
              </h2>
            </HeadingReveal>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p className="text-sm leading-relaxed text-muted md:text-base">
              {selectedWork.subheading}
            </p>
            <p className="text-xs text-muted">
              {lockedIndex !== null
                ? `Paused on ${items[lockedIndex].number} — ${items[lockedIndex].title}. Click again to open the full case study.`
                : 'Continuously sliding — click any project card to stop and focus right on it.'}
            </p>
          </div>
        </div>

        {/* Control Strip: Play/Resume, Prev/Next, & 01..09 Direct Index */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-line py-3.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                isPaused || lockedIndex !== null
                  ? resumeSliding()
                  : lockToProject(0)
              }
              disabled={Boolean(prefersReducedMotion)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-primary surface-card-shadow transition-colors hover:border-accent-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPaused || lockedIndex !== null ? (
                <>
                  <PlayIcon className="h-3 w-3 text-accent" />
                  <span>Resume sliding</span>
                </>
              ) : (
                <>
                  <PauseIcon className="h-3 w-3 text-accent" />
                  <span>Sliding live</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous project"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-primary transition-colors hover:border-accent-2 hover:text-accent"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next project"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-primary transition-colors hover:border-accent-2 hover:text-accent"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Jump to project"
            className="flex flex-wrap items-center gap-1.5"
          >
            {items.map((item, idx) => {
              const isSelected = lockedIndex === idx;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Focus on ${item.number} ${item.title}`}
                  onClick={() => lockToProject(idx)}
                  className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-medium tabular-nums transition-colors ${
                    isSelected
                      ? 'border-accent bg-accent text-accent-fg'
                      : 'border-line bg-surface text-muted hover:border-accent-2 hover:text-primary'
                  }`}
                >
                  {item.number}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Bleed Parallax Sliding Showcase Viewport */}
      <div
        ref={viewportRef}
        onMouseEnter={() => {
          isHoveringRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveringRef.current = false;
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative mt-10 w-full overflow-hidden py-4"
      >
        {/* Subtle Warm Editorial Edge Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-bg to-transparent md:block lg:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-bg to-transparent md:block lg:w-28"
        />

        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-6 will-change-transform md:gap-8"
        >
          {items.map((project, index) => renderCard(project, index, 0))}
          {items.map((project, index) => renderCard(project, index, 1))}
          {items.map((project, index) => renderCard(project, index, 2))}
        </div>
      </div>

      {/* DevTools-Style Focused Inspector Panel (appears when stopped on a clicked project) */}
      {focusedProject && (
        <div className="studio-container mt-8">
          <div className="overflow-hidden rounded-[10px] border border-line-strong bg-surface surface-card-shadow">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-elevated px-5 py-2.5 font-mono text-[11px]">
              <span className="text-accent">
                INSPECTOR // {focusedProject.number} / {selectedWork.totalFormatted} · {focusedProject.category}
              </span>
              <span className="text-muted">
                {focusedProject.organization} ({focusedProject.year})
              </span>
            </div>

            <div className="flex flex-col justify-between gap-5 p-5 md:flex-row md:items-center md:p-6">
              <div className="max-w-2xl">
                <p className="font-display text-2xl font-semibold text-primary">
                  {focusedProject.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {focusedProject.architecture}
                </p>
                {focusedProject.myRole &&
                  !focusedProject.myRole.trim().startsWith('TODO') && (
                    <p className="mt-2 font-mono text-xs text-muted">
                      <strong className="font-medium text-primary">
                        role:
                      </strong>{' '}
                      {focusedProject.myRole}
                    </p>
                  )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    handleOpenProject(focusedProject, lockedIndex ?? 0)
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-[8px] border border-accent bg-accent px-4 py-2.5 font-mono text-xs font-semibold text-accent-fg transition-colors hover:border-primary hover:bg-primary hover:text-primary-fg"
                >
                  <span>Open full case study</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>

                {!prefersReducedMotion && (
                  <button
                    type="button"
                    onClick={resumeSliding}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border border-line bg-bg px-4 py-2.5 font-mono text-xs font-medium text-primary transition-colors hover:border-line-strong"
                  >
                    <PlayIcon className="h-3 w-3 text-accent" />
                    <span>Resume sliding</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <CaseStudyModal
        project={activeProject}
        useNativeViewTransition={canUseViewTransition}
        onClose={handleCloseProject}
      />
    </section>
  );
}
