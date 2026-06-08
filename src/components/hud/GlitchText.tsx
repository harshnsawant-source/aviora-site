"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { scramble } from "@/lib/glitch";

export function GlitchText({
  text, className = "", as: Tag = "span",
}: { text: string; className?: string; as?: "span" | "h1" | "h2" | "h3" }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  // Render the real text on the server + first client render (deterministic, so hydration
  // matches). Only start the random scramble after mount, client-side.
  const [display, setDisplay] = useState(text);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || reduce || !inView) return;
    setDisplay(scramble(text, 0));
    let frame = 0;
    const total = 28;
    const id = setInterval(() => {
      frame++;
      setDisplay(scramble(text, frame / total));
      if (frame >= total) { setDisplay(text); clearInterval(id); }
    }, 28);
    return () => clearInterval(id);
  }, [mounted, inView, reduce, text]);

  return (
    <Tag ref={ref as never} className={`relative inline-block ${className}`} data-text={text}>
      {display}
    </Tag>
  );
}
