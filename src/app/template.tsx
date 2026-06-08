import type { ReactNode } from "react";

import { PageTransition } from "@/components/PageTransition";

// template.tsx remounts on every navigation, so the entrance animation replays
// per route (unlike layout.tsx, which persists).
export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
