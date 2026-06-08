"use client";
import dynamic from "next/dynamic";

const Emblem = dynamic(() => import("./Emblem"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-full bg-[var(--color-red)]/10" />,
});

export function Emblem3D({ className = "" }: { className?: string }) {
  return <div className={className}><Emblem /></div>;
}
