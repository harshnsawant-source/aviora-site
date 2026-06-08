export function CapacityGauge({ pct = 73, label = "CAPACITY" }: { pct?: number; label?: string }) {
  return (
    <div className="text-center font-mono">
      <div className="text-[10px] tracking-[2px] text-[var(--color-amber)]/80">{label}</div>
      <div
        className="mx-auto mt-2 grid h-[74px] w-[74px] place-items-center rounded-full"
        style={{ background: `conic-gradient(var(--color-red) 0% ${pct}%, rgba(255,255,255,.08) ${pct}% 100%)`, boxShadow: "0 0 22px rgba(124,92,255,.5)" }}
      >
        <div className="grid h-14 w-14 place-items-center rounded-full bg-[var(--color-bg)] text-[var(--color-red-bright)] text-glow font-bold">
          {pct}%
        </div>
      </div>
    </div>
  );
}
