"use client";
import { motion, useReducedMotion } from "framer-motion";
import { MEMORY } from "@/lib/content";

export function GrowthPipeline() {
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-col items-center gap-3">
      {MEMORY.pipeline.map((stage, i) => (
        <div key={stage} className="flex flex-col items-center gap-3">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="hud-panel px-8 py-3 font-display text-lg tracking-[2px] text-[var(--color-red-bright)] text-glow"
          >
            {stage}
          </motion.div>
          {i < MEMORY.pipeline.length - 1 && <span className="font-mono text-[var(--color-cyan)]">↓</span>}
        </div>
      ))}
    </div>
  );
}
