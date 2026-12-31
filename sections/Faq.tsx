'use client';

import { PlusIcon } from '@/components/Icons';
import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { useState } from 'react';

export function Faq() {
  const { faqs } = PORTFOLIO_CONTENT;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-line bg-band py-20 md:py-32"
    >
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel text={faqs.label} />
            <HeadingReveal className="mt-4">
              <h2
                id="faq-heading"
                className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.025em] text-primary"
              >
                <RenderSegments segments={faqs.heading} />
              </h2>
            </HeadingReveal>
          </div>

          <div className="divide-y divide-line border-y border-line lg:col-span-7">
            {faqs.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenIdx((prev) => (prev === idx ? null : idx))
                      }
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left transition-colors hover:text-accent"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="mono-motif text-accent">0{idx + 1}</span>
                        <span className="font-display text-lg font-semibold text-primary transition-colors group-hover:text-accent md:text-xl">
                          {item.question}
                        </span>
                      </span>

                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? 'rotate-45 border-accent bg-accent text-accent-fg'
                            : 'rotate-0 border-line bg-surface text-primary group-hover:border-accent-2'
                        }`}
                      >
                        <PlusIcon className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    data-open={isOpen}
                    className="faq-grid-body"
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-9 text-base leading-[1.65] text-muted md:text-[17px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
