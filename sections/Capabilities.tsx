'use client';

import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT } from '@/data/content';
import dynamic from 'next/dynamic';

const EngineeringScene3D = dynamic(
  () =>
    import('@/components/EngineeringScene3D').then(
      (mod) => mod.EngineeringScene3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[220px] w-full items-center justify-center rounded-[8px] border border-line bg-bg/65 font-mono text-xs text-muted sm:h-[250px]">
        Initializing WebGL PBR scene…
      </div>
    )
  }
);

export function Capabilities() {
  const { capabilities, about, selectedWork } = PORTFOLIO_CONTENT;
  const [primaryMod, aiMod, spatialMod] = capabilities.disciplines;
  const liveCount = selectedWork.items.filter((i) => Boolean(i.liveUrl)).length;

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-line bg-band py-20 md:py-28"
    >
      <div className="studio-container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionLabel text={capabilities.label} />
            <HeadingReveal className="mt-4">
              <h2
                id="capabilities-heading"
                className="max-w-3xl font-display text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.028em] text-primary"
              >
                <RenderSegments segments={capabilities.heading} />
              </h2>
            </HeadingReveal>
          </div>
          <span className="font-mono text-xs text-muted">
            BENTO // 5 MODULES · 1 COL MOBILE
          </span>
        </div>

        {/* 5-Box Asymmetric Bento Grid (1 column on mobile, 5 distinct sizes on desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* BOX 1 (LARGEST — Hero Feature Tile): Primary Full-Stack + Interactive 3D PBR Scene */}
          <article className="bento-card group relative flex flex-col justify-between gap-6 rounded-[12px] border border-line border-t-2 border-t-accent-2 bg-surface p-6 surface-card-shadow md:p-8 lg:col-span-7 lg:row-span-2">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 font-mono text-xs text-muted/45 transition-colors duration-200 group-hover:text-accent"
            >
              +
            </span>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[11px] font-medium text-accent">
                  MOD // {primaryMod.number}
                </span>
                <span className="rounded-full border border-line bg-bg px-2.5 py-0.5 font-mono text-[10px] text-live">
                  {liveCount} LIVE DEPLOYMENTS
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.024em] text-primary sm:text-3xl">
                {primaryMod.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-[1.68] text-muted sm:text-[15px]">
                {primaryMod.description}
              </p>
            </div>

            {/* Interactive Three.js PBR + Fresnel + Instancing + ACES Scene */}
            <EngineeringScene3D />

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <p className="font-mono text-[11px] text-muted">
                {primaryMod.stack}
              </p>
              <a
                href="#works"
                className="font-mono text-[11px] font-medium text-accent transition-opacity hover:opacity-80"
              >
                Inspect shipped work →
              </a>
            </div>
          </article>

          {/* BOX 2 (Medium Top-Right): Applied AI & Decision Systems */}
          <article className="bento-card group relative flex flex-col justify-between rounded-[12px] border border-line bg-surface p-6 surface-card-shadow md:p-7 lg:col-span-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 font-mono text-xs text-muted/45 transition-colors duration-200 group-hover:text-accent"
            >
              +
            </span>
            <div>
              <p className="font-mono text-[11px] font-medium text-accent">
                MOD // {aiMod.number}
              </p>
              <h3 className="mt-2.5 font-display text-xl font-semibold tracking-[-0.02em] text-primary sm:text-2xl">
                {aiMod.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-muted">
                {aiMod.description}
              </p>
            </div>
            <p className="mt-5 border-t border-line pt-4 font-mono text-[11px] text-muted">
              {aiMod.stack}
            </p>
          </article>

          {/* BOX 3 (Medium Mid-Right): Interactive 3D Web & Spatial AR */}
          <article className="bento-card group relative flex flex-col justify-between rounded-[12px] border border-line bg-surface p-6 surface-card-shadow md:p-7 lg:col-span-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 font-mono text-xs text-muted/45 transition-colors duration-200 group-hover:text-accent"
            >
              +
            </span>
            <div>
              <p className="font-mono text-[11px] font-medium text-accent">
                MOD // {spatialMod.number}
              </p>
              <h3 className="mt-2.5 font-display text-xl font-semibold tracking-[-0.02em] text-primary sm:text-2xl">
                {spatialMod.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-muted">
                {spatialMod.description}
              </p>
            </div>
            <p className="mt-5 border-t border-line pt-4 font-mono text-[11px] text-muted">
              {spatialMod.stack}
            </p>
          </article>

          {/* BOX 4 (Wide Bottom-Left): 3-Stage Delivery Pipeline */}
          <article className="bento-card rounded-[12px] border border-line bg-surface p-6 surface-card-shadow md:p-7 lg:col-span-8">
            <div className="flex items-center justify-between gap-2 pb-4">
              <p className="font-mono text-[11px] font-medium text-accent">
                PIPELINE // DELIVERY FLOW
              </p>
              <span className="font-mono text-[11px] text-muted">
                SCHEMA → UI → VERIFY
              </span>
            </div>
            <div className="grid grid-cols-1 gap-5 border-t border-line pt-5 sm:grid-cols-3">
              {capabilities.steps.map((step) => (
                <div
                  key={step.step}
                  className="border-b border-line pb-4 last:border-b-0 last:pb-0 sm:border-r sm:border-b-0 sm:pr-5 sm:pb-0 sm:last:border-r-0 sm:last:pr-0"
                >
                  <p className="font-mono text-[11px] text-accent">
                    STAGE_{step.step}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* BOX 5 (Compact Bottom-Right): Verified Rigor & Credentials */}
          <article className="bento-card flex flex-col justify-between rounded-[12px] border border-line bg-surface p-6 surface-card-shadow md:p-7 lg:col-span-4">
            <div>
              <p className="font-mono text-[11px] font-medium text-accent">
                VERIFIED // RIGOR
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-primary">
                Tested, documented, and peer-reviewed.
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-live" />
                  <span>4× CS Lab Teaching Assistant (UNRAM)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-live" />
                  <span>Registered National Software IP (HKI)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-live" />
                  <span>Responsible Security Disclosure Recognition</span>
                </li>
              </ul>
            </div>
            <a
              href="#about"
              className="mt-5 inline-flex items-center gap-1 border-t border-line pt-4 font-mono text-[11px] font-medium text-accent transition-opacity hover:opacity-80"
            >
              View {about.credentials.length} verified certificates →
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
