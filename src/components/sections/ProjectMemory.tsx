import { Reveal } from "@/components/Reveal";
import { GlitchText } from "@/components/hud/GlitchText";
import { GrowthPipeline } from "./GrowthPipeline";
import { MEMORY } from "@/lib/content";

export function ProjectMemory() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 py-32">
      <div className="font-mono text-[10px] tracking-[3px] text-[var(--color-amber)]/80">{MEMORY.index}</div>
      <GlitchText as="h2" text={MEMORY.title} className="mt-2 font-display text-3xl font-bold tracking-[2px] text-[var(--color-ink)] sm:text-4xl" />
      <div className="mt-10 grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h3 className="whitespace-pre-line font-display text-2xl leading-snug text-[var(--color-red-bright)] text-glow">{MEMORY.headline}</h3>
          <p className="mt-4 font-body text-base leading-relaxed text-[var(--color-ink)]/70">{MEMORY.body}</p>
        </Reveal>
        <GrowthPipeline />
      </div>
    </section>
  );
}
