export function SectionLabel({ text }: { text: string }) {
  return (
    <p className="text-xs font-medium tracking-[0.08em] text-muted uppercase">
      {text}
    </p>
  );
}
