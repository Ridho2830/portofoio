'use client';

import { ArrowUpRightIcon, CloseIcon, DownloadIcon } from '@/components/Icons';
import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { PillButton } from '@/components/PillButton';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT, type CredentialItem } from '@/data/content';
import { STUDIO_EASE } from '@/lib/motion';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

function ExperienceGrid() {
  const { experience } = PORTFOLIO_CONTENT.about;

  return (
    <div
      id="experience"
      className="mt-16 border-t border-line pt-14 lg:mt-20 lg:pt-16"
    >
      {/* Clean Full-Width Header (No Empty Side Rail) */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <SectionLabel text="Experience · git log" />
          <HeadingReveal className="mt-3">
            <h3 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-primary">
              Academic, industry &amp; research milestones.
            </h3>
          </HeadingReveal>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] text-muted surface-card-shadow">
          <span className="h-1.5 w-1.5 rounded-full bg-live" />
          <span>git log --oneline --verified ({experience.length})</span>
        </div>
      </div>

      {/* Balanced 2x2 Commit Grid */}
      <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {experience.map((item, idx) => {
          const isHead = idx === 0;
          return (
            <li key={item.id}>
              <article
                className={`bento-card flex h-full flex-col justify-between rounded-[12px] border border-line bg-surface p-6 surface-card-shadow ${
                  isHead ? 'border-t-2 border-t-accent-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-accent">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          isHead ? 'bg-live' : 'bg-accent'
                        }`}
                      />
                      <span>
                        {isHead ? 'HEAD' : `0${experience.length - idx}`}
                      </span>
                      <span className="text-muted">·</span>
                      <span>{item.period}</span>
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {item.organization}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-xl font-semibold leading-snug text-primary">
                    {item.role}
                  </h4>

                  <p className="mt-2.5 text-sm leading-[1.65] text-muted">
                    {item.summary}
                  </p>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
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
      className="border-t border-line py-20 md:py-28"
    >
      <div className="studio-container">
        <SectionLabel text={about.label} />

        {/* Balanced 2-Column Editorial Bio + Resume (Matched Column Heights, Zero Dead Void) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column (5 cols): Portrait + Direct CV & Quick Facts Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-line bg-surface surface-card-shadow">
              <div className="relative aspect-[4/3.6] w-full">
                <Image
                  src={about.portrait}
                  alt={about.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex items-center justify-between border-t border-line px-5 py-3 text-xs text-muted">
                <span className="font-medium text-primary">{site.fullName}</span>
                <span className="font-mono text-[11px]">{site.location}</span>
              </div>
            </div>

            {/* Compact CV Download Card filling the left rail cleanly */}
            <div className="flex flex-1 flex-col justify-between gap-4 rounded-[12px] border border-line border-t-2 border-t-accent-2 bg-surface p-5 surface-card-shadow">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] font-medium text-accent">
                    RESUME // PDF
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-primary">
                    Curriculum Vitae
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    1-page ATS-ready summary · Updated {site.copyrightYear}
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-line bg-bg text-accent">
                  <DownloadIcon className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <span className="font-mono text-[11px] text-muted">
                  B.Eng. Informatics · UNRAM
                </span>
                <PillButton
                  href={site.cvUrl}
                  label="Download CV"
                  variant="primary"
                  size="sm"
                  download
                />
              </div>
            </div>
          </div>

          {/* Right Column (7 cols): Heading, Bio, & Tight Profile Ledger */}
          <div className="flex flex-col justify-between gap-6 rounded-[12px] border border-line bg-surface p-6 surface-card-shadow md:p-8 lg:col-span-7">
            <div>
              <HeadingReveal>
                <h2
                  id="about-heading"
                  className="font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.025em] text-primary"
                >
                  <RenderSegments segments={about.heading} />
                </h2>
              </HeadingReveal>

              <p className="mt-4 text-sm leading-[1.7] text-muted md:text-[15.5px]">
                {about.paragraph}
              </p>
            </div>

            {/* Structured Profile Ledger */}
            <div className="divide-y divide-line border-t border-line pt-5">
              <div className="grid grid-cols-1 gap-1.5 pb-4 sm:grid-cols-12">
                <span className="mono-motif text-accent sm:col-span-3">
                  Current
                </span>
                <p className="text-sm font-medium text-primary sm:col-span-9">
                  {about.resume.now}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12">
                <span className="mono-motif sm:col-span-3">Previously</span>
                <p className="text-sm text-muted sm:col-span-9">
                  {about.resume.before}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12">
                <span className="mono-motif sm:col-span-3">Education</span>
                <p className="text-sm text-muted sm:col-span-9">
                  {about.resume.education}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-4 sm:grid-cols-12">
                <span className="mono-motif pt-1 sm:col-span-3">
                  Core Stack
                </span>
                <div className="flex flex-wrap gap-1.5 sm:col-span-9">
                  {about.resume.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-[11px] text-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Full-Width Verified Credentials Gallery (3x2 Visual Cards) */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium text-accent">
                CREDENTIALS // VERIFIED DOCUMENTS
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-primary">
                Certificates, Registered IP &amp; Research
              </h3>
            </div>
            <p className="font-mono text-xs text-muted">
              Click any card to inspect original document
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {about.credentials.map((cred) => {
              const pdfDoc = isPdf(cred.fileUrl);
              return (
                <button
                  key={cred.id}
                  type="button"
                  onClick={() => setSelectedCredential(cred)}
                  className="bento-card pressable group flex cursor-pointer flex-col overflow-hidden rounded-[12px] border border-line bg-surface text-left surface-card-shadow"
                >
                  {/* Visual Thumbnail Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-bg">
                    {pdfDoc ? (
                      <div className="flex h-full w-full flex-col justify-between p-5 tech-grid-bg">
                        <div className="flex items-center justify-between">
                          <span className="rounded-md border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                            PDF · RESEARCH PAPER
                          </span>
                          <span className="font-mono text-[10px] text-muted">
                            {cred.year}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          <p className="font-mono text-[11px] text-live">
                            PR-012 · GILI × WINIT 2026
                          </p>
                          <p className="line-clamp-2 font-display text-base font-semibold leading-snug text-primary">
                            Android Bima Script Learning via TensorFlow Lite
                          </p>
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={cred.fileUrl}
                        alt={cred.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                        className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                    <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full border border-line bg-surface/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-live backdrop-blur-sm">
                      {cred.year}
                    </span>
                  </div>

                  {/* Card Meta */}
                  <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
                    <div>
                      <p className="font-mono text-[11px] text-muted">
                        {cred.issuer}
                      </p>
                      <h4 className="mt-1.5 font-display text-base font-semibold leading-snug text-primary transition-colors group-hover:text-accent">
                        {cred.title}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between border-t border-line pt-3 font-mono text-[11px] text-accent">
                      <span>Inspect document</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Full-Width 2x2 Experience Grid */}
        <ExperienceGrid />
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
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedCredential(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-backdrop p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 16, scale: 0.96 }
              }
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                transition: { duration: 0.24, ease: STUDIO_EASE }
              }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: 10,
                      scale: 0.97,
                      transition: { duration: 0.17, ease: STUDIO_EASE }
                    }
              }
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[12px] border border-line bg-surface surface-card-shadow"
            >
              <div className="flex items-start justify-between gap-4 border-b border-line bg-bg/65 px-6 py-4">
                <div>
                  <p className="font-mono text-xs text-muted">
                    {selectedCredential.issuer} · {selectedCredential.year}
                  </p>
                  <h3
                    id="credential-modal-title"
                    className="mt-0.5 font-display text-xl font-bold text-primary sm:text-2xl"
                  >
                    {selectedCredential.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCredential(null)}
                  aria-label="Close document preview"
                  className="pressable inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted hover:border-line-strong hover:text-primary"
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
                    className="pressable inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-accent-fg hover:bg-primary hover:text-primary-fg"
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
                  className="cursor-pointer text-xs text-muted transition-colors hover:text-primary"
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
