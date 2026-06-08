"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/** A cursor companion: an exact-tracking dot + a spring-lagged glowing ring that grows
 *  over interactive elements. Desktop (fine pointer) only; disabled for reduced-motion. */
export function CursorFollower() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 30, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 300, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    if (typeof window === "undefined" || !window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      setHovering(!!t?.closest("a, button, [role='button'], input, textarea, select"));
    };
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* exact-tracking dot */}
      <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[200]">
        <div className="-translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ width: 6, height: 6, background: "var(--color-blue)", boxShadow: "0 0 8px var(--color-blue)" }} />
      </motion.div>

      {/* spring-lagged ring */}
      <motion.div style={{ x: ringX, y: ringY }} className="pointer-events-none fixed left-0 top-0 z-[200]">
        <motion.div
          animate={{ scale: hovering ? 1.9 : 1, opacity: hovering ? 0.95 : 0.55 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: 34, height: 34,
            border: "1px solid var(--color-violet)",
            boxShadow: "0 0 16px rgba(124,92,255,0.5), inset 0 0 10px rgba(124,92,255,0.25)",
          }}
        />
      </motion.div>
    </>
  );
}
