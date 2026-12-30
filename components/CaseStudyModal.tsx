'use client';

import type { WorkItem } from '@/data/content';
import { STUDIO_EASE } from '@/lib/motion';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useEffect } from 'react';
import {
  ArrowUpRightIcon,
  CheckDotIcon,
  CloseIcon,
  DownloadIcon
} from './Icons';

interface CaseStudyModalProps {
  project: WorkItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 24, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.98 }
            }
            transition={{ duration: 0.3, ease: STUDIO_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[16px] border border-line bg-surface sm:rounded-[12px]"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-line bg-bg/60 px-6 py-5 sm:px-8">
              <div>
                <p className="mono-motif text-accent">
                  {project.number} · {project.category} · {project.year}
                </p>
                <h3
                  id="case-study-modal-title"
                  className="mt-1 font-serif text-3xl text-primary sm:text-4xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  {project.role} — {project.organization}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-white/25 hover:text-primary"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Case Study Content */}
            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px] border border-line bg-bg">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 720px"
                  className="object-cover object-top"
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-[10px] border border-line bg-bg/55 p-5">
                  <p className="text-xs font-medium tracking-wider text-muted uppercase">
                    The Challenge
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-primary/90">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-[10px] border border-line bg-bg/55 p-5">
                  <p className="text-xs font-medium tracking-wider text-muted uppercase">
                    Architecture &amp; Solution
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-primary/90">
                    {project.architecture}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium tracking-wider text-muted uppercase">
                  Engineering Contributions
                </p>
                <ul className="mt-3 space-y-2.5">
                  {project.contributions.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                    >
                      <CheckDotIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-line pt-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line bg-bg px-3.5 py-1 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-bg/80 px-6 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-xs font-semibold text-[#0A0A0B] transition-opacity hover:opacity-90"
                  >
                    <span>Visit live site</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-primary transition-colors hover:border-white/25"
                >
                  <span>GitHub</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5 text-muted" />
                </a>

                {project.briefUrl && (
                  <a
                    href={project.briefUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-muted transition-colors hover:border-white/25 hover:text-primary"
                  >
                    <DownloadIcon className="h-3.5 w-3.5 text-accent" />
                    <span>Technical brief (.md)</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs font-medium text-muted transition-colors hover:text-primary"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
