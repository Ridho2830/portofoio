'use client';

import {
  FadeUp,
  RenderSegments,
  StaggerGroup,
  StaggerItem
} from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT } from '@/data/content';

export function ValueIntro() {
  const { valueIntro } = PORTFOLIO_CONTENT;

  return (
    <section
      aria-labelledby="value-statement-heading"
      className="border-t border-line py-24 md:py-40"
    >
      <div className="studio-container">
        <FadeUp>
          <SectionLabel text={valueIntro.label} />
        </FadeUp>

        <FadeUp delay={0.08} className="mt-8">
          <h2
            id="value-statement-heading"
            className="max-w-[1040px] font-serif text-[clamp(2.35rem,5vw,4.5rem)] leading-[1.08] tracking-[-0.022em] text-primary"
          >
            <RenderSegments segments={valueIntro.statement} />
          </h2>
        </FadeUp>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-8 md:mt-24 md:grid-cols-12 md:gap-8">
          {valueIntro.columns.map((col) => (
            <StaggerItem
              key={col.number}
              className="border-t border-line pt-6 md:col-span-4"
            >
              <span className="mono-motif">{col.number}</span>
              <h3 className="mt-3 font-serif text-2xl text-primary md:text-3xl">
                {col.title}
              </h3>
              <p className="mt-3 text-base leading-[1.65] text-muted md:text-[17px]">
                {col.body}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
