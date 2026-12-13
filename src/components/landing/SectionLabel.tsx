export function SectionLabel({ title, note }: { title: string; note: string }) {
  return (
    <div className="meta mb-[max(42px,5vw)] flex justify-between gap-4 border-b border-current/20 pb-6">
      <span>{title}</span>
      <span className="text-right">{note}</span>
    </div>
  );
}
