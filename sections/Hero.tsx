'use client';

import { CountUp } from '@/components/CountUp';
import { CheckDotIcon } from '@/components/Icons';
import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { PillButton } from '@/components/PillButton';
import { PORTFOLIO_CONTENT } from '@/data/content';
import Image from 'next/image';

export function Hero() {
  const { hero } = PORTFOLIO_CONTENT;

  return (
    <section
      id="top"
      aria-labelledby="hero-headline"
      className="hero-editorial-bg pt-12 pb-20 md:pt-20 md:pb-28"
    >
      <div className="studio-container">
        {/* Top Meta Row: Identity + Availability */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6 md:mb-10">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-accent-2/70 bg-surface surface-card-shadow">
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

          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-1.5 surface-card-shadow">
            <span
              className="inline-block h-2 w-2 rounded-full bg-accent-2"
              aria-hidden="true"
            />
            <span className="text-xs font-medium text-muted">
              {hero.availability}
            </span>
          </div>
        </div>

        {/* Immediate Hero Display Headline (Zero LCP delay) */}
        <HeadingReveal immediate>
          <h1
            id="hero-headline"
            className="max-w-[1040px] font-serif text-[clamp(2.75rem,6.8vw,6.25rem)] leading-[1.04] tracking-[-0.028em] text-primary"
          >
            {hero.headlineLines.map((lineSegments, lineIdx) => (
              <span key={lineIdx} className="block">
                <RenderSegments segments={lineSegments} />
              </span>
            ))}
          </h1>
        </HeadingReveal>

        {/* Sub-grid for Bullets, Actions & Authentic Verified Credentials */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:mt-14 lg:grid-cols-12 lg:items-end">
          <div className="space-y-8 lg:col-span-7">
            <ul className="space-y-3">
              {hero.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-base text-muted md:text-[17px]"
                >
                  <CheckDotIcon className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-4">
              <PillButton
                href={hero.primaryCta.href}
                label={hero.primaryCta.label}
                variant="primary"
              />
              <PillButton
                href={hero.secondaryCta.href}
                label={hero.secondaryCta.label}
                variant="secondary"
                download
              />
            </div>
          </div>

          {/* Verified Track Record Strip */}
          <dl className="grid grid-cols-1 gap-4 rounded-[12px] border border-line border-t-2 border-t-accent-2 bg-surface p-5 surface-card-shadow sm:grid-cols-3 lg:col-span-5">
            {hero.credentialsStrip.map((item, idx) => (
              <div
                key={idx}
                className="border-b border-line pb-3 last:border-b-0 last:pb-0 sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0 sm:last:border-r-0 sm:last:pr-0"
              >
                <dt className="text-sm font-semibold text-primary">
                  {'count' in item ? (
                    <CountUp to={item.count} suffix={item.suffix} />
                  ) : (
                    item.title
                  )}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Compact Programmatically Derived Stack Strip (so Selected Work appears immediately next) */}
        <div className="mt-12 flex flex-wrap items-center gap-2.5 border-t border-line pt-7">
          {hero.stackChips.map((chip) => (
            <div
              key={chip.name}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 surface-card-shadow transition-colors duration-200 hover:border-accent-2"
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-live"
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-primary sm:text-sm">
                {chip.name}
              </span>
              <span className="mono-motif text-[11px] text-muted">
                <CountUp to={chip.count} /> {chip.unit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
