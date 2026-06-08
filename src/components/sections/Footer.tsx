import { FOOTER } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-red)]/20 px-6 py-10 text-center font-mono text-[10px] tracking-[2px] text-[var(--color-ink)]/45">
      <div className="font-display text-[var(--color-red)] text-glow">AIVORA</div>
      <div className="mt-2">{FOOTER.founders}</div>
      <div className="mt-1 text-[var(--color-amber)]/70">{FOOTER.status}</div>
    </footer>
  );
}
