"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

type Node = { x: number; y: number };
export function NeuralNet({ className = "", nodeColor = "rgba(124,92,255,0.65)", count = 14 }: { className?: string; nodeColor?: string; count?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    const resize = () => { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; };
    resize();
    const nodes: Node[] = Array.from({ length: count }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height }));
    let raf = 0, t = 0;
    const render = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      // edges
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < cv.width / 4) {
          ctx.strokeStyle = `rgba(0,229,255,${(1 - dist / (cv.width / 4)) * 0.18})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      // nodes (pulse)
      nodes.forEach((n, i) => {
        const r = 2 + (reduce ? 0 : Math.sin(t / 30 + i) * 0.8 + 0.8);
        ctx.fillStyle = nodeColor; ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill();
      });
      t++;
      if (!reduce) raf = requestAnimationFrame(render);
    };
    render(); // draws at least once (static when reduced)
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [reduce, count, nodeColor]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}
