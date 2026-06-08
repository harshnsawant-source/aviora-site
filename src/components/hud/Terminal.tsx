"use client";
import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { useTypewriter } from "@/lib/useTypewriter";

export function Terminal({ lines, className = "" }: { lines: string[]; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const visible = useTypewriter(lines, 38, !reduce && inView);

  // index of the last line that currently has any visible characters (cursor target)
  let lastActive = -1;
  for (let i = 0; i < visible.length; i++) if (visible[i].length > 0) lastActive = i;

  return (
    <div ref={ref} className={`font-mono text-sm leading-6 ${className}`}>
      {visible.map((l, i) => (
        <div key={i} className="text-[var(--color-cyan)]">
          <span className="text-[var(--color-red)]">&gt;</span> {l}
          {!reduce && i === lastActive && <span className="animate-pulse">_</span>}
        </div>
      ))}
    </div>
  );
}
