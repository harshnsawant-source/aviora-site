const STREAMS = [{ y: "18%", d: "9s" }, { y: "48%", d: "13s" }, { y: "73%", d: "11s" }];
export function DataStreams() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {STREAMS.map((s, i) => (
        <div key={i} className="absolute h-px w-24 motion-safe:animate-[packet_linear_infinite]"
          style={{ top: s.y, left: 0, animationDuration: s.d, background: "linear-gradient(90deg, transparent, var(--color-cyan), transparent)", opacity: 0.4 }} />
      ))}
      <style>{`@keyframes packet{0%{transform:translateX(-10vw)}100%{transform:translateX(110vw)}}`}</style>
    </div>
  );
}
