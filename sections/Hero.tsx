'use client';

import { CheckDotIcon } from '@/components/Icons';
import { RenderSegments } from '@/components/Motion';
import { PillButton } from '@/components/PillButton';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { STAGGER_STEP, STUDIO_EASE } from '@/lib/motion';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';

export function Hero() {
  const { hero } = PORTFOLIO_CONTENT;
  const prefersReducedMotion = useReducedMotion();

  const lineCount = hero.headlineLines.length;
  const postHeadlineDelay = lineCount * STAGGER_STEP + 0.14;

  return (
    <section
      id="top"
      aria-labelledby="hero-headline"
      className="pt-12 pb-24 md:pt-22 md:pb-36"
    >
      <div className="studio-container">
        {/* Top Meta Row: Identity + Availability */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: STUDIO_EASE }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-line bg-surface">
              <Image
                src={hero.avatar}
                alt={hero.avatarAlt}
                fill
                priority
                sizes="40px"
                className="object-cover"
              />
            </div>
            <span className="text-sm font-medium text-primary/90">
              {hero.roleLabel}
            </span>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-1.5">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-xs text-muted">{hero.availability}</span>
          </div>
        </motion.div>

        {/* Line-by-Line Mask Reveal Headline */}
        <h1
          id="hero-headline"
          className="max-w-[1040px] font-serif text-[clamp(2.85rem,7vw,6.5rem)] leading-[1.03] tracking-[-0.028em] text-primary"
        >
          {hero.headlineLines.map((lineSegments, lineIdx) => (
            <span
              key={lineIdx}
              className="block overflow-hidden pb-[0.07em]"
            >
              {prefersReducedMotion ? (
                <span className="block">
                  <RenderSegments segments={lineSegments} />
                </span>
              ) : (
                <motion.span
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 0.8,
                    delay: lineIdx * STAGGER_STEP,
                    ease: STUDIO_EASE
                  }}
                  className="block will-change-transform"
                >
                  <RenderSegments segments={lineSegments} />
                </motion.span>
              )}
            </span>
          ))}
        </h1>

        {/* Sub-grid for Bullets, Actions & Authentic Verified Credentials */}
        <div className="mt-12 grid grid-cols-1 gap-12 md:mt-16 lg:grid-cols-12 lg:items-end">
          <div className="space-y-8 lg:col-span-7">
            <motion.ul
              initial={prefersReducedMotion ? false : 'hidden'}
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: STAGGER_STEP,
                    delayChildren: postHeadlineDelay
                  }
                }
              }}
              className="space-y-3"
            >
              {hero.bullets.map((bullet) => (
                <motion.li
                  key={bullet}
                  variants={
                    prefersReducedMotion
                      ? undefined
                      : {
                          hidden: { opacity: 0, y: 16 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.65, ease: STUDIO_EASE }
                          }
                        }
                  }
                  className="flex items-start gap-3 text-base text-muted md:text-[17px]"
                >
                  <CheckDotIcon className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  <span>{bullet}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: postHeadlineDelay + STAGGER_STEP * 3,
                ease: STUDIO_EASE
              }}
              className="flex flex-wrap items-center gap-4"
            >
              <PillButton
                href={hero.primaryCta.href}
                label={hero.primaryCta.label}
                variant="primary"
                magnetic
              />
              <PillButton
                href={hero.secondaryCta.href}
                label={hero.secondaryCta.label}
                variant="secondary"
                download
              />
            </motion.div>
          </div>

          {/* Authentic Verified Track Record Strip */}
          <motion.dl
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: postHeadlineDelay + STAGGER_STEP * 4,
              ease: STUDIO_EASE
            }}
            className="grid grid-cols-1 gap-4 rounded-[12px] border border-line bg-surface/75 p-5 sm:grid-cols-3 lg:col-span-5"
          >
            {hero.credentialsStrip.map((item) => (
              <div
                key={item.metric}
                className="border-b border-line pb-3 last:border-b-0 last:pb-0 sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0 sm:last:border-r-0 sm:last:pr-0"
              >
                <dt className="text-sm font-semibold text-primary">
                  {item.metric}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted">
                  {item.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
