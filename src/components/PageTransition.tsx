"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// Soft entrance on each route. Used from app/template.tsx (which remounts per
// navigation). Reduced-motion users get no animation.
export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
