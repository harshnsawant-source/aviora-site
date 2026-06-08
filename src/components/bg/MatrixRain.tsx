"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function MatrixRain({ side = "left", width = 120 }: { side?: "left" | "right"; width?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduce) return;
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    cv.width = width; cv.height = cv.offsetHeight;
    const cols = Math.floor(width / 12);
    const drops = new Array(cols).fill(0).map(() => Math.random() * cv.height);
    let raf = 0;
    const draw = () => {
      ctx.fillStyle = "rgba(8,6,10,0.08)"; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = "rgba(255,85,102,0.55)"; ctx.font = "11px monospace";
      drops.forEach((y, i) => {
        ctx.fillText(Math.random() > 0.5 ? "1" : "0", i * 12, y);
        drops[i] = y > cv.height ? 0 : y + 1.1;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [reduce, width]);

  if (reduce) return null;
  return (
    <canvas ref={ref} aria-hidden
      className={`pointer-events-none absolute top-0 h-full opacity-[0.08] ${side === "left" ? "left-0" : "right-0"}`}
      style={{ width }} />
  );
}
