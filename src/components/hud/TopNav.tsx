"use client";
import { NAV } from "@/lib/content";

export function TopNav() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 flex h-11 items-center justify-between border-b border-[var(--color-red)]/40 bg-[var(--color-bg)]/65 px-5 backdrop-blur-md" style={{ boxShadow: "0 1px 18px rgba(124,92,255,.25)" }}>
      <span className="font-display text-sm font-extrabold tracking-[3px] text-[var(--color-red)] text-glow">AVIORA</span>
      <div className="hidden gap-5 font-mono text-[10px] tracking-[2px] text-[var(--color-ink)]/55 sm:flex">
        {NAV.map((n) => (
          <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-[var(--color-red)] transition-colors">{n}</a>
        ))}
      </div>
    </nav>
  );
}
