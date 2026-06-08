import { GlitchText } from "@/components/hud/GlitchText";
import { Emblem3D } from "@/components/three/Emblem3D";
import { ConsoleStrip } from "@/components/hud/ConsoleStrip";
import { HERO } from "@/lib/content";

export function Hero() {
  return (
    <section id="home" className="relative grid min-h-screen place-items-center overflow-hidden px-6 pt-11">
      <Emblem3D className="pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="mb-4 font-mono text-[10px] tracking-[4px] text-[var(--color-amber)]/85">{HERO.tagline}</div>
        <GlitchText as="h1" text={HERO.title} className="font-display text-7xl font-black tracking-[2px] text-[var(--color-red)] text-glow sm:text-8xl" />
        <div className="mt-4 font-body text-base tracking-[3px] text-[var(--color-ink)]/85">{HERO.sub}</div>
        <p className="mx-auto mt-3 max-w-md font-body text-sm text-[var(--color-ink)]/60">{HERO.desc}</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <a href="#contact" className="font-mono text-xs tracking-[2px] px-6 py-3 font-bold text-[var(--color-bg)] bg-[var(--color-red)] motion-safe:animate-pulse" style={{ boxShadow: "0 0 14px rgba(255,42,60,.7),0 0 30px rgba(255,42,60,.4)" }}>{HERO.primary}</a>
          <a href="#services" className="font-mono text-xs tracking-[2px] px-6 py-3 text-[var(--color-amber)] border border-[var(--color-amber)]/50 bg-[var(--color-amber)]/5">{HERO.secondary}</a>
        </div>
      </div>
      <ConsoleStrip className="absolute inset-x-4 bottom-4 z-10" />
    </section>
  );
}
