export function Readout({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`font-mono ${className}`}>
      <div className="text-[10px] tracking-[2px] text-[var(--color-amber)]/80">{label}</div>
      <div className="text-xs text-[var(--color-ink)]/70 mt-1">{children}</div>
    </div>
  );
}
