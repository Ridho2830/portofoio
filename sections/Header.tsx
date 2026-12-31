'use client';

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
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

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
      <header className="sticky top-0 z-50 border-b border-line bg-bg/88 backdrop-blur-md">
        <div className="studio-container flex h-18 items-center justify-between">
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="font-serif text-2xl tracking-tight text-primary transition-opacity hover:opacity-85"
            aria-label={`${PORTFOLIO_CONTENT.site.fullName} — Home`}
          >
            {PORTFOLIO_CONTENT.site.name}
            <span className="text-accent">.</span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {PORTFOLIO_CONTENT.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-200 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={PORTFOLIO_CONTENT.site.cvUrl}
              download="Rafly-Ridho-Sukardi-Resume.pdf"
              className="hidden items-center gap-1.5 text-sm text-muted transition-colors hover:text-primary lg:inline-flex"
            >
              <DownloadIcon className="h-3.5 w-3.5 text-accent" />
              <span>Resume</span>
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
              className="relative z-[60] inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-primary transition-colors hover:border-line-strong md:hidden"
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
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pt-26 pb-10 md:hidden"
          >
            <nav aria-label="Mobile links">
              <ul className="space-y-3.5">
                {PORTFOLIO_CONTENT.nav.links.map((link, idx) => (
                  <li key={link.href} className="border-b border-line pb-3.5">
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline justify-between font-serif text-4xl text-primary transition-colors hover:text-accent"
                    >
                      <span>{link.label}</span>
                      <span className="mono-motif">0{idx + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-3">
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
                className="flex w-full items-center justify-center gap-2 rounded-full border border-line bg-surface py-3.5 text-sm font-medium text-primary"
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
