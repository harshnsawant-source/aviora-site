import { Reveal } from "@/components/Reveal";
import { GlassPanel } from "@/components/hud/GlassPanel";
import { GlitchText } from "@/components/hud/GlitchText";
import { AgentGraph } from "./AgentGraph";
import { ORCHESTRATION } from "@/lib/content";

export function ProjectOrchestration() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-32">
      <div className="font-mono text-[10px] tracking-[3px] text-[var(--color-amber)]/80">{ORCHESTRATION.index}</div>
      <GlitchText as="h2" text={ORCHESTRATION.title} className="mt-2 font-display text-3xl font-bold tracking-[2px] text-[var(--color-ink)] sm:text-4xl" />
      <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
        <Reveal>
          <p className="font-body text-base leading-relaxed text-[var(--color-ink)]/70">{ORCHESTRATION.desc}</p>
        </Reveal>
        <GlassPanel className="p-4"><AgentGraph /></GlassPanel>
      </div>
    </section>
  );
}
