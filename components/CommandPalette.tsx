'use client';

import { PORTFOLIO_CONTENT } from '@/data/content';
import { useEffect, useState } from 'react';
import { ArrowRightIcon, CloseIcon, DownloadIcon } from './Icons';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { nav, site, selectedWork } = PORTFOLIO_CONTENT;
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const sections = [
    ...nav.links,
    { label: 'Contact', href: '#contact' }
  ].filter((item) => !q || item.label.toLowerCase().includes(q));

  const projects = selectedWork.items.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );

  const handleJump = (href: string) => {
    onClose();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.hash = href;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-start justify-center bg-backdrop px-4 pt-[12vh] backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-[12px] border border-line-strong bg-surface surface-stack-shadow"
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-line bg-surface-elevated px-4 py-3">
          <span className="font-mono text-xs text-accent">&gt;_</span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or stack (e.g. Next.js, TFLite)..."
            className="w-full bg-transparent font-mono text-sm text-primary placeholder:text-muted/65 focus:outline-hidden"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] border border-line bg-surface text-muted hover:text-primary"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] space-y-5 overflow-y-auto p-4">
          {sections.length > 0 && (
            <div>
              <p className="mono-motif mb-2 px-2">Navigate</p>
              <ul className="space-y-1">
                {sections.map((sec) => (
                  <li key={sec.href}>
                    <button
                      type="button"
                      onClick={() => handleJump(sec.href)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-[8px] px-3 py-2 text-left text-sm text-primary transition-colors hover:bg-surface-elevated hover:text-accent"
                    >
                      <span>{sec.label}</span>
                      <span className="font-mono text-[11px] text-muted">
                        {sec.href}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {projects.length > 0 && (
            <div>
              <p className="mono-motif mb-2 px-2">Projects ({projects.length})</p>
              <ul className="space-y-1">
                {projects.slice(0, 6).map((p) => (
                  <li key={p.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        window.dispatchEvent(
                          new CustomEvent('portfolio:focus-project', {
                            detail: { slug: p.slug }
                          })
                        );
                        document
                          .querySelector('#works')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] px-3 py-2 text-left transition-colors hover:bg-surface-elevated"
                    >
                      <div className="min-w-0">
                        <span className="mr-2 font-mono text-[11px] text-accent">
                          {p.number}
                        </span>
                        <span className="text-sm font-medium text-primary">
                          {p.title}
                        </span>
                        <span className="ml-2 hidden text-xs text-muted sm:inline">
                          · {p.category}
                        </span>
                      </div>
                      <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-line pt-3">
            <a
              href={site.cvUrl}
              download="Rafly-Ridho-Sukardi-Resume.pdf"
              onClick={onClose}
              className="flex w-full items-center justify-between rounded-[8px] px-3 py-2 text-sm text-primary transition-colors hover:bg-surface-elevated hover:text-accent"
            >
              <span className="inline-flex items-center gap-2">
                <DownloadIcon className="h-4 w-4 text-accent" />
                <span>Download Resume (PDF)</span>
              </span>
              <span className="font-mono text-[11px] text-muted">.pdf</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
