'use client';

import { ArrowUpRightIcon, CloseIcon } from '@/components/Icons';
import {
  FadeUp,
  RenderSegments,
  StaggerGroup,
  StaggerItem
} from '@/components/Motion';
import { PillButton } from '@/components/PillButton';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT, type CredentialItem } from '@/data/content';
import { STUDIO_EASE } from '@/lib/motion';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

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
      className="border-t border-line py-24 md:py-36"
    >
      <div className="studio-container">
        <FadeUp>
          <SectionLabel text={about.label} />
        </FadeUp>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Portrait Image (5 cols) */}
          <FadeUp className="lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-line bg-surface">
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
          </FadeUp>

          {/* Right Column: Heading, Bio, Resume Ledger & Verified Credentials (7 cols) */}
          <div className="lg:col-span-7">
            <FadeUp delay={0.06}>
              <h2
                id="about-heading"
                className="font-serif text-[clamp(2.25rem,4.4vw,3.9rem)] leading-[1.08] tracking-[-0.022em] text-primary"
              >
                <RenderSegments segments={about.heading} />
              </h2>
            </FadeUp>

            <FadeUp delay={0.12}>
              <p className="mt-6 text-base leading-[1.68] text-muted md:text-[17px]">
                {about.paragraph}
              </p>
            </FadeUp>

            {/* Compact Resume Card */}
            <FadeUp delay={0.18} className="mt-10">
              <div className="rounded-[12px] border border-line bg-surface p-6 md:p-8">
                <StaggerGroup className="divide-y divide-line">
                  <StaggerItem className="grid grid-cols-1 gap-2 pb-5 sm:grid-cols-12">
                    <span className="mono-motif text-accent sm:col-span-3">
                      Current
                    </span>
                    <p className="text-sm text-primary sm:col-span-9 sm:text-base">
                      {about.resume.now}
                    </p>
                  </StaggerItem>

                  <StaggerItem className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                    <span className="mono-motif sm:col-span-3">Experience</span>
                    <p className="text-sm text-muted sm:col-span-9 sm:text-base">
                      {about.resume.before}
                    </p>
                  </StaggerItem>

                  <StaggerItem className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12">
                    <span className="mono-motif sm:col-span-3">Education</span>
                    <p className="text-sm text-muted sm:col-span-9 sm:text-base">
                      {about.resume.education}
                    </p>
                  </StaggerItem>

                  <StaggerItem className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12">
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
                  </StaggerItem>

                  {/* Selected Verified Credentials & Certificates */}
                  <StaggerItem className="grid grid-cols-1 gap-3 pt-5 sm:grid-cols-12">
                    <span className="mono-motif pt-1 sm:col-span-3">
                      Verified Docs
                    </span>
                    <ul className="space-y-2.5 sm:col-span-9">
                      {about.credentials.map((cred) => (
                        <li key={cred.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedCredential(cred)}
                            className="group flex w-full items-baseline justify-between gap-3 text-left text-sm transition-colors hover:text-accent"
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
                  </StaggerItem>
                </StaggerGroup>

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
            </FadeUp>
          </div>
        </div>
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
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: 0.25, ease: STUDIO_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[12px] border border-line bg-surface"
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
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-white/25 hover:text-primary"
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
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-[#0A0A0B]"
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
