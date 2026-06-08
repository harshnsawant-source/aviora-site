import { Reveal } from "@/components/Reveal";
import { GlassPanel } from "@/components/hud/GlassPanel";
import { GlitchText } from "@/components/hud/GlitchText";
import { SERVICES } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-6xl px-6 py-32">
      <GlitchText as="h2" text="SERVICES" className="font-display text-3xl font-bold tracking-[3px] text-[var(--color-ink)] sm:text-4xl" />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <Reveal key={s.code}>
            <GlassPanel className="h-full p-6 transition-shadow hover:shadow-[0_0_30px_rgba(124,92,255,.35)]">
              <div className="font-mono text-[10px] tracking-[2px] text-[var(--color-amber)]/80">{s.code}</div>
              <h3 className="mt-2 font-display text-lg text-[var(--color-red-bright)]">{s.name}</h3>
              <p className="mt-2 font-body text-sm text-[var(--color-ink)]/65">{s.desc}</p>
            </GlassPanel>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
