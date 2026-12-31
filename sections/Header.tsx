'use client';

import { CommandPalette } from '@/components/CommandPalette';
import { DownloadIcon } from '@/components/Icons';
import { PillButton } from '@/components/PillButton';
import { ThemeToggle } from '@/components/ThemeToggle';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { STUDIO_EASE } from '@/lib/motion';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring
} from 'framer-motion';
import { useEffect, useState } from 'react';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  // Global Cmd+K / Ctrl+K shortcut for Quick Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="studio-container flex h-16 items-center justify-between gap-4">
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-primary transition-opacity hover:opacity-85"
            aria-label={`${PORTFOLIO_CONTENT.site.fullName} — Home`}
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-live"
            />
            <span>
              rafly<span className="text-accent">.dev</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-6 lg:gap-7">
              {PORTFOLIO_CONTENT.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-mono text-xs text-muted transition-colors duration-200 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick command palette"
              className="hidden cursor-pointer items-center gap-2 rounded-[8px] border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-line-strong hover:text-primary sm:inline-flex"
            >
              <span>Search</span>
              <kbd className="rounded border border-line bg-bg px-1.5 py-0.5 text-[10px] text-primary">
                ⌘K
              </kbd>
            </button>

            <a
              href={PORTFOLIO_CONTENT.site.cvUrl}
              download="Rafly-Ridho-Sukardi-Resume.pdf"
              className="hidden items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-primary lg:inline-flex"
            >
              <DownloadIcon className="h-3.5 w-3.5 text-accent" />
              <span>CV</span>
            </a>

            <ThemeToggle />

            <div className="hidden md:block">
              <PillButton
                href={PORTFOLIO_CONTENT.nav.cta.href}
                label={PORTFOLIO_CONTENT.nav.cta.label}
                variant="primary"
                size="sm"
              />
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-overlay"
              aria-label={
                menuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="relative z-[60] inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-line bg-surface text-primary transition-colors hover:border-line-strong md:hidden"
            >
              <span className="sr-only">Menu</span>
              <div className="flex w-4 flex-col gap-1.5">
                <span
                  className={`block h-[1.5px] w-full bg-primary transition-transform duration-300 ${
                    menuOpen ? 'translate-y-[3.75px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-primary transition-transform duration-300 ${
                    menuOpen ? '-translate-y-[3.75px] -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="h-[2px] w-full origin-left bg-accent-2"
          />
        )}
      </header>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pt-24 pb-10 md:hidden"
          >
            <nav aria-label="Mobile links">
              <ul className="space-y-3">
                {PORTFOLIO_CONTENT.nav.links.map((link, idx) => (
                  <li key={link.href} className="border-b border-line pb-3">
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline justify-between font-display text-3xl font-semibold text-primary transition-colors hover:text-accent"
                    >
                      <span>{link.label}</span>
                      <span className="mono-motif">0{idx + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setPaletteOpen(true);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-line bg-surface py-3 font-mono text-xs text-primary"
              >
                <span>&gt;_ Open Quick Command Palette</span>
              </button>
              <PillButton
                href={PORTFOLIO_CONTENT.nav.cta.href}
                label={PORTFOLIO_CONTENT.nav.cta.label}
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              />
              <a
                href={PORTFOLIO_CONTENT.site.cvUrl}
                download="Rafly-Ridho-Sukardi-Resume.pdf"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-line bg-surface py-3 text-sm font-medium text-primary"
              >
                <DownloadIcon className="h-4 w-4 text-accent" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
