export function SectionLabel({ text }: { text: string }) {
  return (
    <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.08em] text-accent uppercase">
      <span
        aria-hidden="true"
        className="inline-block h-1.5 w-1.5 rounded-[2px] bg-accent-2"
      />
      <span>{'// '}{text}</span>
    </p>
  );
}
