const COORDS = [
  { x: "12%", y: "22%", t: "X: 31.008" },
  { x: "78%", y: "35%", t: "Y: 72.117" },
  { x: "30%", y: "70%", t: "MEMORY NODE 245" },
  { x: "65%", y: "82%", t: "SECTOR 0xA3" },
];
export function FloatingCoords() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {COORDS.map((c, i) => (
        <span key={i} className="absolute font-mono text-[9px] tracking-[2px] text-[var(--color-amber)]/25"
          style={{ left: c.x, top: c.y }}>{c.t}</span>
      ))}
    </div>
  );
}
