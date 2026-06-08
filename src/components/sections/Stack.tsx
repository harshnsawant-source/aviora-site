import { Reveal } from "@/components/Reveal";
import { GlitchText } from "@/components/hud/GlitchText";
import { STACK } from "@/lib/content";

export function Stack() {
  return (
    <section id="stack" className="relative mx-auto max-w-4xl px-6 py-32">
      <GlitchText as="h2" text="ARSENAL" className="font-display text-3xl font-bold tracking-[3px] text-[var(--color-ink)] sm:text-4xl" />
      <div className="mt-8 flex flex-wrap gap-3">
        {STACK.map((t) => (
          <Reveal key={t}>
            <span className="font-mono text-xs tracking-[1px] border border-[var(--color-cyan)]/30 bg-[var(--color-cyan)]/5 px-4 py-2 text-[var(--color-ink)]/75">{t}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
