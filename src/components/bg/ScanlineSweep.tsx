export function ScanlineSweep() {
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-30"
        style={{ background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,.25) 3px, transparent 4px)" }} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 h-32 motion-safe:animate-[sweep_7s_ease-in-out_infinite]"
        style={{ background: "linear-gradient(180deg, transparent, rgba(124,92,255,.12), transparent)", filter: "blur(4px)" }} />
      <style>{`@keyframes sweep{0%{top:-128px}100%{top:100vh}}`}</style>
    </>
  );
}
