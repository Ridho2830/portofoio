import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT } from '@/data/content';

export function Capabilities() {
  const { capabilities } = PORTFOLIO_CONTENT;

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-line bg-band py-20 md:py-32"
    >
      <div className="studio-container">
        <SectionLabel text={capabilities.label} />

        <HeadingReveal className="mt-4">
          <h2
            id="capabilities-heading"
            className="max-w-3xl font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.024em] text-primary"
          >
            <RenderSegments segments={capabilities.heading} />
          </h2>
        </HeadingReveal>

        {/* 3 Core Engineering Disciplines */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {capabilities.disciplines.map((item) => (
            <div
              key={item.number}
              className="flex flex-col justify-between rounded-[12px] border border-line bg-surface p-6 surface-card-shadow transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong md:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="mono-motif text-accent">{item.number}</span>
                  <span
                    aria-hidden="true"
                    className="h-[2px] w-7 rounded-full bg-accent-2"
                  />
                </div>
                <h3 className="mt-4 font-serif text-2xl text-primary md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-muted md:text-base">
                  {item.description}
                </p>
              </div>
              <p className="mt-6 border-t border-line pt-4 text-xs text-muted/85">
                {item.stack}
              </p>
            </div>
          ))}
        </div>

        {/* Compact Merged 3-Step Delivery Process */}
        <div className="mt-8 grid grid-cols-1 gap-6 rounded-[12px] border border-line bg-surface p-6 surface-card-shadow md:grid-cols-3 md:p-8">
          {capabilities.steps.map((step) => (
            <div
              key={step.step}
              className="border-b border-line pb-5 last:border-b-0 last:pb-0 md:border-r md:border-b-0 md:pr-6 md:pb-0 md:last:border-r-0 md:last:pr-0"
            >
              <p className="mono-motif text-muted">Step {step.step}</p>
              <h3 className="mt-2 font-serif text-2xl text-primary">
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
