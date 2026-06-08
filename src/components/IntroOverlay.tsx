"use client";
import { useEffect, useRef, useState } from "react";

/** Full-screen opening title sequence: plays the landing clip once, then fades to reveal
 *  the site. Skippable. Plays once per session; skipped entirely for reduced-motion. */
export function IntroOverlay() {
  const [fading, setFading] = useState(false); // started fade-out
  const [gone, setGone] = useState(false);     // fully removed
  const finished = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    try { sessionStorage.setItem("aivora-intro-seen", "1"); } catch {}
    setFading(true);
    document.body.style.overflow = "";
    setTimeout(() => setGone(true), 800); // matches fade duration
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("aivora-intro-seen") === "1"; } catch {}
    if (reduce || seen) { setGone(true); return; }
    document.body.style.overflow = "hidden";
    // Fallback in case the video never fires `ended` (autoplay blocked, etc.)
    const fallback = setTimeout(finish, 12000);
    return () => { clearTimeout(fallback); document.body.style.overflow = ""; };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] grid place-items-center bg-[#05060f] transition-opacity duration-700 ${fading ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <video ref={videoRef} src="/landing.mp4" poster="/landing-poster.jpg"
        autoPlay muted playsInline aria-hidden onEnded={finish}
        className="h-full w-full object-cover" />
      <button onClick={finish}
        className="absolute bottom-6 right-6 z-10 border border-[var(--color-ink)]/30 bg-black/30 px-4 py-2 font-mono text-xs tracking-[2px] text-[var(--color-ink)]/80 backdrop-blur-sm transition-colors hover:text-[var(--color-ink)]">
        SKIP &#9656;
      </button>
    </div>
  );
}
