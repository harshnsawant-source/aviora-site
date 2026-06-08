import { GlassPanel } from "@/components/hud/GlassPanel";
import { GlitchText } from "@/components/hud/GlitchText";
import { Terminal } from "@/components/hud/Terminal";
import { PROCESS } from "@/lib/content";

export function Process() {
  return (
    <section id="process" className="relative mx-auto max-w-3xl px-6 py-32">
      <GlitchText as="h2" text="PROCESS" className="font-display text-3xl font-bold tracking-[3px] text-[var(--color-ink)] sm:text-4xl" />
      <GlassPanel className="mt-8 p-6">
        <Terminal lines={PROCESS} />
      </GlassPanel>
    </section>
  );
}
