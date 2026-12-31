import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT } from '@/data/content';

export function Capabilities() {
  const { capabilities } = PORTFOLIO_CONTENT;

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
            ARCH // 3 CORE MODULES
          </span>
        </div>

        {/* Asymmetric Tech Bento Grid */}
        <div className="relative mt-10 grid grid-cols-1 gap-5 md:grid-cols-12">
          {capabilities.disciplines.map((item, idx) => (
            <div
              key={item.number}
              className={`group relative flex flex-col justify-between rounded-[10px] border border-line bg-surface p-6 surface-card-shadow transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong md:p-7 ${
                idx === 0
                  ? 'border-t-2 border-t-accent-2 md:col-span-5'
                  : idx === 1
                    ? 'md:col-span-4'
                    : 'md:col-span-3'
              }`}
            >
              {/* Precision Crosshair Corner Tick */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3.5 font-mono text-[11px] text-muted/45 transition-colors group-hover:text-accent"
              >
                +
              </span>

              <div>
                <p className="font-mono text-[11px] font-medium text-accent">
                  MOD // {item.number}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-muted">
                  {item.description}
                </p>
              </div>

              <p className="mt-6 border-t border-line pt-4 font-mono text-[11px] text-muted">
                {item.stack}
              </p>
            </div>
          ))}
        </div>

        {/* Compact Engineering Pipeline Bar */}
        <div className="mt-6 grid grid-cols-1 gap-5 rounded-[10px] border border-line bg-surface p-6 surface-card-shadow md:grid-cols-3 md:p-7">
          {capabilities.steps.map((step) => (
            <div
              key={step.step}
              className="border-b border-line pb-4 last:border-b-0 last:pb-0 md:border-r md:border-b-0 md:pr-6 md:pb-0 md:last:border-r-0 md:last:pr-0"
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
      </div>
    </section>
  );
}
