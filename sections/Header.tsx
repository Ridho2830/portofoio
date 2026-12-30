'use client';

import { DownloadIcon } from '@/components/Icons';
import { PillButton } from '@/components/PillButton';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { STAGGER_STEP, STUDIO_EASE } from '@/lib/motion';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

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
      <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="studio-container flex h-18 items-center justify-between">
          {/* Left Logo / Name */}
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="font-serif text-2xl tracking-tight text-primary transition-opacity hover:opacity-85"
            aria-label={`${PORTFOLIO_CONTENT.site.fullName} — Home`}
          >
            {PORTFOLIO_CONTENT.site.name}
            <span className="text-accent">.</span>
          </a>

          {/* Center Navigation Links (Desktop) */}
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

          {/* Right CV Link, Pill CTA & Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_CONTENT.site.cvUrl}
              download="Rafly-Ridho-Sukardi-Resume.pdf"
              className="hidden items-center gap-1.5 text-sm text-muted transition-colors hover:text-primary lg:inline-flex"
            >
              <DownloadIcon className="h-3.5 w-3.5 text-accent" />
              <span>Resume</span>
            </a>

            <div className="hidden md:block">
              <PillButton
                href={PORTFOLIO_CONTENT.nav.cta.href}
                label={PORTFOLIO_CONTENT.nav.cta.label}
                variant="primary"
                size="sm"
                magnetic
              />
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-overlay"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="relative z-[60] inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-primary transition-colors hover:border-accent md:hidden"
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
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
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
            transition={{ duration: 0.28, ease: STUDIO_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pt-26 pb-10 md:hidden"
          >
            <nav aria-label="Mobile links">
              <motion.ul
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: STAGGER_STEP,
                      delayChildren: 0.05
                    }
                  }
                }}
                className="space-y-3.5"
              >
                {PORTFOLIO_CONTENT.nav.links.map((link, idx) => (
                  <motion.li
                    key={link.href}
                    variants={
                      prefersReducedMotion
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 20 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.55, ease: STUDIO_EASE }
                            }
                          }
                    }
                    className="border-b border-line pb-3.5"
                  >
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline justify-between font-serif text-4xl text-primary transition-colors hover:text-accent"
                    >
                      <span>{link.label}</span>
                      <span className="mono-motif">0{idx + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>

            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.45, ease: STUDIO_EASE }}
              className="space-y-3"
            >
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
