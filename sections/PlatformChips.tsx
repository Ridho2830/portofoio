'use client';

import { CountUp } from '@/components/CountUp';
import { FadeUp, StaggerGroup, StaggerItem } from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT } from '@/data/content';

export function PlatformChips() {
  const { platformChips } = PORTFOLIO_CONTENT;

  return (
    <section
      aria-label="Technologies and live deployments"
      className="border-t border-line py-16 md:py-24"
    >
      <div className="studio-container">
        <FadeUp className="mb-8">
          <SectionLabel text={platformChips.label} />
        </FadeUp>

        <StaggerGroup className="flex flex-wrap gap-3">
          {platformChips.items.map((chip) => (
            <StaggerItem key={chip.name}>
              <div className="inline-flex items-center gap-3 rounded-full border border-line bg-surface px-5 py-2.5 transition-colors duration-200 hover:border-white/20">
                <span
                  className="inline-block h-2 w-2 rounded-full bg-live"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-primary">
                  {chip.name}
                </span>
                <span className="mono-motif text-[11px] text-muted">
                  <CountUp to={chip.count} /> {chip.status}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
