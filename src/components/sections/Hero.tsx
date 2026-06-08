import { GlitchText } from "@/components/hud/GlitchText";
import { VideoBackground } from "@/components/VideoBackground";
import { ConsoleStrip } from "@/components/hud/ConsoleStrip";
import { HERO } from "@/lib/content";

export function Hero() {
  return (
    <section id="home" className="relative grid min-h-screen place-items-center overflow-hidden px-6 pt-11">
      {/* Landing video */}
      <VideoBackground src="/landing.mp4" poster="/landing-poster.jpg"
        className="absolute inset-0 h-full w-full" />
      {/* Scrim: improves text contrast + masks the corner watermark */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 45%, rgba(5,6,15,0.35) 0%, rgba(5,6,15,0.78) 70%, #05060f 100%)" }} />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="mb-4 font-mono text-[10px] tracking-[4px] text-[var(--color-amber)]/85">{HERO.tagline}</div>
        <GlitchText as="h1" text={HERO.title} className="font-display text-7xl font-black tracking-[2px] text-[var(--color-ink)] text-glow sm:text-8xl" />
        <div className="mt-4 font-body text-base tracking-[3px] text-[var(--color-ink)]/85">{HERO.sub}</div>
        <p className="mx-auto mt-3 max-w-md font-body text-sm text-[var(--color-ink)]/65">{HERO.desc}</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <a href="#contact" className="font-mono text-xs tracking-[2px] px-6 py-3 font-bold text-[var(--color-bg)] bg-[var(--color-red)] motion-safe:animate-pulse" style={{ boxShadow: "0 0 14px rgba(124,92,255,.7),0 0 30px rgba(124,92,255,.4)" }}>{HERO.primary}</a>
          <a href="#services" className="font-mono text-xs tracking-[2px] px-6 py-3 text-[var(--color-amber)] border border-[var(--color-amber)]/50 bg-[var(--color-amber)]/5">{HERO.secondary}</a>
        </div>
      </div>
      <ConsoleStrip className="absolute inset-x-4 bottom-4 z-10" />
    </section>
  );
}
