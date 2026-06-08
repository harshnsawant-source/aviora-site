"use client";
import { useReducedMotion } from "framer-motion";

/** Autoplaying muted background video. Reduced-motion users get the static poster. */
export function VideoBackground({
  src, poster, className = "",
}: { src: string; poster: string; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={poster} alt="" aria-hidden className={`object-cover ${className}`} />;
  }
  return (
    <video src={src} poster={poster} autoPlay muted loop playsInline aria-hidden
      className={`object-cover ${className}`} />
  );
}
