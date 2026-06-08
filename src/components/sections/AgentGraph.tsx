import { NeuralNet } from "@/components/bg/NeuralNet";
import { ORCHESTRATION } from "@/lib/content";

export function AgentGraph() {
  return (
    <div className="relative h-72 w-full">
      <NeuralNet className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 grid grid-cols-3 place-items-center gap-2 p-4">
        {ORCHESTRATION.nodes.map((n) => (
          <span key={n} className="font-mono text-[10px] tracking-[1px] text-[var(--color-red-bright)] border border-[var(--color-red)]/40 bg-[var(--color-bg)]/60 px-2 py-1">
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}
