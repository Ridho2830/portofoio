'use client';

import { PlusIcon } from '@/components/Icons';
import {
  FadeUp,
  RenderSegments,
  StaggerGroup,
  StaggerItem
} from '@/components/Motion';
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
      className="border-t border-line py-24 md:py-40"
    >
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Heading (5 cols) */}
          <div className="lg:col-span-5">
            <FadeUp>
              <SectionLabel text={faqs.label} />
            </FadeUp>
            <FadeUp delay={0.08} className="mt-6">
              <h2
                id="faq-heading"
                className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.024em] text-primary"
              >
                <RenderSegments segments={faqs.heading} />
              </h2>
            </FadeUp>
          </div>

          {/* Right 6-Question Accordion (7 cols) */}
          <StaggerGroup className="divide-y divide-line border-y border-line lg:col-span-7">
            {faqs.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <StaggerItem key={item.question}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenIdx((prev) => (prev === idx ? null : idx))
                      }
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-accent"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="mono-motif">0{idx + 1}</span>
                        <span className="font-serif text-xl text-primary transition-colors group-hover:text-accent md:text-2xl">
                          {item.question}
                        </span>
                      </span>

                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen
                            ? 'rotate-45 border-accent bg-accent text-[#0A0A0B]'
                            : 'rotate-0 border-line bg-surface text-primary group-hover:border-accent/60'
                        }`}
                      >
                        <PlusIcon className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  {/* Smooth CSS grid-template-rows 0fr -> 1fr accordion body */}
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
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
