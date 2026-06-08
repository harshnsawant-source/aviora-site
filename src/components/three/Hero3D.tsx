"use client";

import dynamic from "next/dynamic";

// The 3D scene depends on browser APIs (WebGL) and is heavy, so it is loaded
// client-only and lazily. ssr:false is valid here because this is a Client
// Component (Next.js requires that). A lightweight skeleton shows while it loads.
const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full animate-pulse rounded-3xl bg-white/5" />
  ),
});

export function Hero3D({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Scene />
    </div>
  );
}
