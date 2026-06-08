export function ConsoleStrip({ className = "" }: { className?: string }) {
  return (
    <div className={`hud-panel font-mono text-[9px] leading-4 text-[var(--color-ink)]/60 px-3 py-2 overflow-hidden ${className}`}>
      <div><span className="text-[var(--color-amber)]">&gt; SYSTEM CONSOLE</span> &nbsp; init aivora.core ... ok &nbsp;|&nbsp; load services[6] ... ok &nbsp;|&nbsp; pipeline secure tls1.3 ... ok</div>
      <div><span className="text-[var(--color-amber)]">&gt;</span> latency 12ms &nbsp;|&nbsp; deploy [####] 100% &nbsp;|&nbsp; awaiting visitor input <span className="text-[var(--color-red)] animate-pulse">_</span></div>
    </div>
  );
}
