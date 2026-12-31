import type { HeadlineSegment } from '@/data/content';
import type { ReactNode } from 'react';

export function RenderSegments({
  segments
}: {
  segments: readonly HeadlineSegment[];
}) {
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.italic || seg.accent) {
          return (
            <em
              key={idx}
              className={`font-serif italic ${
                seg.accent ? 'text-accent' : 'text-primary'
              }`}
            >
              {seg.text}
            </em>
          );
        }
        return <span key={idx}>{seg.text}</span>;
      })}
    </>
  );
}

export function HeadingReveal({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}
