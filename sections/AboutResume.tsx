'use client';

import { ArrowUpRightIcon, CloseIcon } from '@/components/Icons';
import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { PillButton } from '@/components/PillButton';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT, type CredentialItem } from '@/data/content';
import { STUDIO_EASE } from '@/lib/motion';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring
} from 'framer-motion';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

function ExperienceTimeline() {
  const { experience } = PORTFOLIO_CONTENT.about;
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 58%']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.25
  });

  return (
    <div
      id="experience"
      className="mt-20 border-t border-line pt-16 lg:mt-28 lg:pt-20"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Sticky Editorial Rail Header (4 cols) */}
        <div className="lg:sticky lg:top-24 lg:col-span-4">
          <SectionLabel text="Experience · git log" />
          <HeadingReveal className="mt-4">
            <h3 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-primary">
              Academic, industry &amp; research milestones.
            </h3>
          </HeadingReveal>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Verified teaching, production internship, conference research, and
            security disclosure track record.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-[8px] border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-live" />
            <span>git log --oneline --verified</span>
          </div>
        </div>

        {/* Scroll-drawn violet commit graph (8 cols) */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-10 lg:col-span-8">
          <svg
            aria-hidden="true"
            viewBox="0 0 2 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-3 bottom-3 left-[7px] h-[calc(100%-24px)] w-[2px]"
          >
            <line
              x1="1"
              y1="0"
              x2="1"
              y2="100"
              stroke="var(--border)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            {prefersReducedMotion ? (
              <line
                x1="1"
                y1="0"
                x2="1"
                y2="100"
                stroke="var(--accent-2)"
                strokeWidth="2.2"
                vectorEffect="non-scaling-stroke"
              />
            ) : (
              <motion.path
                d="M 1 0 V 100"
                fill="none"
                stroke="var(--accent-2)"
                strokeWidth="2.2"
                vectorEffect="non-scaling-stroke"
                style={{ pathLength: smoothProgress }}
              />
            )}
          </svg>

          <ol className="space-y-5">
            {experience.map((item, idx) => (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-8 flex h-4 w-4 items-center justify-center rounded-full border border-accent bg-bg sm:-left-10"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      idx === 0 ? 'bg-live' : 'bg-accent'
                    }`}
                  />
                </span>

                <div className="rounded-[10px] border border-line bg-surface p-5 surface-card-shadow transition-colors duration-200 hover:border-line-strong sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-accent">
                      <span>{idx === 0 ? 'HEAD' : `0${experience.length - idx}`}</span>
                      <span className="text-muted">·</span>
                      <span>{item.period}</span>
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {item.organization}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-xl font-semibold leading-tight text-primary">
                    {item.role}
                  </h4>
                  <p className="mt-2.5 text-sm leading-[1.65] text-muted">
                    {item.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export function AboutResume() {
  const { about, site } = PORTFOLIO_CONTENT;
  const [selectedCredential, setSelectedCredential] =
    useState<CredentialItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedCredential) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCredential(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCredential]);

  const isPdf = (url: string) => url.toLowerCase().endsWith('.pdf');

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-line py-20 md:py-32"
    >
      <div className="studio-container">
        <SectionLabel text={about.label} />

        <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Portrait Image (5 cols) */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-line bg-surface surface-card-shadow">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={about.portrait}
                  alt={about.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex items-center justify-between border-t border-line px-5 py-3.5 text-xs text-muted">
                <span className="font-medium text-primary/90">
                  {site.fullName}
                </span>
                <span>{site.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Heading, Bio, Resume Ledger & Verified Credentials (7 cols) */}
          <div className="lg:col-span-7">
            <HeadingReveal>
              <h2
                id="about-heading"
                className="font-display text-[clamp(1.95rem,3.8vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-primary"
              >
                <RenderSegments segments={about.heading} />
              </h2>
            </HeadingReveal>

            <p className="mt-6 text-base leading-[1.68] text-muted md:text-[17px]">
              {about.paragraph}
            </p>

            {/* Compact Resume Card */}
            <div className="mt-10 rounded-[12px] border border-line border-t-2 border-t-accent-2 bg-surface p-6 surface-card-shadow md:p-8">
              <div className="divide-y divide-line">
                <div className="grid grid-cols-1 gap-2 pb-5 sm:grid-cols-12">
                  <span className="mono-motif text-accent sm:col-span-3">
                    Current
                  </span>
                  <p className="text-sm text-primary sm:col-span-9 sm:text-base">
                    {about.resume.now}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                  <span className="mono-motif sm:col-span-3">Experience</span>
                  <p className="text-sm text-muted sm:col-span-9 sm:text-base">
                    {about.resume.before}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                  <span className="mono-motif sm:col-span-3">Education</span>
                  <p className="text-sm text-muted sm:col-span-9 sm:text-base">
                    {about.resume.education}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12">
                  <span className="mono-motif pt-1 sm:col-span-3">
                    Core Stack
                  </span>
                  <div className="flex flex-wrap gap-2 sm:col-span-9">
                    {about.resume.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-line bg-bg px-3.5 py-1 text-xs text-muted"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Selected Verified Credentials & Certificates */}
                <div className="grid grid-cols-1 gap-3 pt-5 sm:grid-cols-12">
                  <span className="mono-motif pt-1 sm:col-span-3">
                    Verified Docs
                  </span>
                  <ul className="space-y-2.5 sm:col-span-9">
                    {about.credentials.map((cred) => (
                      <li key={cred.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedCredential(cred)}
                          className="group flex w-full cursor-pointer items-baseline justify-between gap-3 text-left text-sm transition-colors hover:text-accent"
                        >
                          <span className="text-primary/90 transition-colors group-hover:text-accent">
                            {cred.title}
                            <span className="ml-2 text-xs text-muted">
                              · {cred.issuer} ({cred.year})
                            </span>
                          </span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                <div>
                  <p className="text-sm font-medium text-primary">
                    Curriculum Vitae
                  </p>
                  <p className="text-xs text-muted">
                    1-page ATS-ready PDF summary
                  </p>
                </div>
                <PillButton
                  href={site.cvUrl}
                  label="Download CV (PDF)"
                  variant="primary"
                  size="sm"
                  download
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Full-Width Experience Timeline with Scroll-Drawn Gold Line */}
        <ExperienceTimeline />
      </div>

      {/* Verified Document Preview Modal */}
      <AnimatePresence>
        {selectedCredential && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCredential(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-backdrop p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 16, scale: 0.99 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.99 }
              }
              transition={{ duration: 0.24, ease: STUDIO_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[12px] border border-line bg-surface surface-card-shadow"
            >
              <div className="flex items-start justify-between gap-4 border-b border-line bg-bg/65 px-6 py-4">
                <div>
                  <p className="text-xs text-muted">
                    {selectedCredential.issuer} · {selectedCredential.year}
                  </p>
                  <h3
                    id="credential-modal-title"
                    className="mt-0.5 font-serif text-2xl text-primary"
                  >
                    {selectedCredential.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCredential(null)}
                  aria-label="Close document preview"
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-primary"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-auto bg-bg p-4 sm:p-6">
                {isPdf(selectedCredential.fileUrl) ? (
                  <iframe
                    src={selectedCredential.fileUrl}
                    title={selectedCredential.title}
                    className="h-[64vh] w-full rounded-[8px] border border-line bg-surface"
                  />
                ) : (
                  <div className="relative mx-auto aspect-[16/11] w-full max-w-3xl overflow-hidden rounded-[8px] border border-line bg-surface">
                    <Image
                      src={selectedCredential.fileUrl}
                      alt={selectedCredential.title}
                      fill
                      sizes="(max-width: 1024px) 95vw, 800px"
                      className="object-contain p-2"
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-bg/80 px-6 py-3.5">
                <div className="flex items-center gap-3">
                  <a
                    href={selectedCredential.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-fg transition-colors hover:bg-primary hover:text-primary-fg"
                  >
                    <span>Open original file</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                  {selectedCredential.verifyUrl && (
                    <a
                      href={selectedCredential.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-primary"
                    >
                      <span>Verify credential ID</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCredential(null)}
                  className="text-xs text-muted transition-colors hover:text-primary"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
