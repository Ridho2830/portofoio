'use client';

import { CountUp } from '@/components/CountUp';
import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { PillButton } from '@/components/PillButton';
import { TechWorkbench } from '@/components/TechWorkbench';
import { PORTFOLIO_CONTENT } from '@/data/content';
import Image from 'next/image';

export function Hero() {
  const { hero, site } = PORTFOLIO_CONTENT;

  return (
    <section
      id="top"
      aria-labelledby="hero-headline"
      className="tech-grid-bg pt-10 pb-20 md:pt-16 md:pb-28"
    >
      <div className="studio-container">
        {/* Top Telemetry Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-[8px] border border-line-strong bg-surface">
              <Image
                src={hero.avatar}
                alt={hero.avatarAlt}
                fill
                priority
                sizes="36px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-mono text-xs font-medium text-primary">
                {site.fullName}
              </p>
              <p className="font-mono text-[11px] text-muted">
                {site.role} · {site.location}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-[8px] border border-line bg-surface px-3.5 py-1.5 surface-card-shadow">
            <span
              className="inline-block h-2 w-2 rounded-full bg-live"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] text-muted">
              {hero.availability}
            </span>
          </div>
        </div>

        {/* Split Asymmetric Engineering Workbench Hero (7 + 5 cols) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity, Display Headline, Specs & CTAs */}
          <div className="lg:col-span-7">
            <HeadingReveal immediate>
              <h1
                id="hero-headline"
                className="font-display text-[clamp(2.35rem,5.2vw,4.6rem)] font-bold leading-[1.06] tracking-[-0.032em] text-primary"
              >
                {hero.headlineLines.map((lineSegments, lineIdx) => (
                  <span key={lineIdx} className="block">
                    <RenderSegments segments={lineSegments} />
                  </span>
                ))}
              </h1>
            </HeadingReveal>

            <ul className="mt-7 space-y-2.5">
              {hero.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted md:text-[15.5px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 font-mono text-xs text-accent"
                  >
                    &gt;
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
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

            {/* Verified Telemetry Counters */}
            <dl className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {hero.credentialsStrip.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-[10px] border border-line border-t-2 border-t-accent-2/75 bg-surface px-4 py-3.5 surface-card-shadow"
                >
                  <dt className="font-display text-lg font-semibold text-primary">
                    {'count' in item ? (
                      <CountUp to={item.count} suffix={item.suffix} />
                    ) : (
                      item.title
                    )}
                  </dt>
                  <dd className="mt-1 font-mono text-[11px] leading-snug text-muted">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Interactive Terminal & Code-Spec Workbench */}
          <div className="lg:col-span-5">
            <TechWorkbench />
          </div>
        </div>

        {/* Programmatically Derived Live Stack Telemetry Strip */}
        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-line pt-6">
          {hero.stackChips.map((chip) => (
            <div
              key={chip.name}
              className="inline-flex items-center gap-2 rounded-[8px] border border-line bg-surface px-3.5 py-1.5 surface-card-shadow transition-colors duration-200 hover:border-line-strong"
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-live"
                aria-hidden="true"
              />
              <span className="text-xs font-medium text-primary">
                {chip.name}
              </span>
              <span className="font-mono text-[11px] text-accent">
                <CountUp to={chip.count} /> {chip.unit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
