'use client';

import { CountUp } from '@/components/CountUp';
import { PORTFOLIO_CONTENT } from '@/data/content';

export function TechMarquee() {
  const { stackChips } = PORTFOLIO_CONTENT.hero;
  const { tools } = PORTFOLIO_CONTENT.about.resume;

  const items = [
    ...stackChips.map((chip) => ({
      key: `chip-${chip.name}`,
      label: chip.name,
      meta: `${chip.count} ${chip.unit}`,
      count: chip.count,
      unit: chip.unit,
      live: true
    })),
    ...tools.map((tool) => ({
      key: `tool-${tool}`,
      label: tool,
      meta: undefined,
      count: undefined,
      unit: undefined,
      live: false
    }))
  ];

  const renderTrack = (duplicate: boolean) => (
    <div
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center gap-2.5 pr-2.5"
    >
      {items.map((item) => (
        <div
          key={`${duplicate ? 'dup-' : ''}${item.key}`}
          className="inline-flex shrink-0 items-center gap-2 rounded-[8px] border border-line bg-surface px-3.5 py-1.5 surface-card-shadow transition-colors duration-200 hover:border-line-strong"
        >
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              item.live ? 'bg-live' : 'bg-muted/45'
            }`}
            aria-hidden="true"
          />
          <span className="text-xs font-medium text-primary">{item.label}</span>
          {item.count !== undefined && item.unit && (
            <span className="font-mono text-[11px] text-accent">
              {duplicate ? (
                `${item.count} ${item.unit}`
              ) : (
                <>
                  <CountUp to={item.count} /> {item.unit}
                </>
              )}
            </span>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div
      aria-label="Core technologies and live deployments"
      className="marquee-viewport mt-12 border-t border-line pt-6"
    >
      <div className="marquee-track flex w-max items-center">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  );
}
