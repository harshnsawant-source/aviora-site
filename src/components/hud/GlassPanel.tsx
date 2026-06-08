import type { ReactNode } from "react";

export function GlassPanel({
  children, className = "", as: Tag = "div",
}: { children: ReactNode; className?: string; as?: "div" | "section" | "article" }) {
  return <Tag className={`hud-panel ${className}`}>{children}</Tag>;
}
