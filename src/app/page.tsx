import { Hero3D } from "@/components/three/Hero3D";
import { Reveal } from "@/components/Reveal";
import { scaleIn } from "@/components/motion/variants";

// Server Component composing the (client) animated pieces. Add/replace sections
// per project — the animation infrastructure is already wired.
export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      {/* Hero: 3D background + animated headline */}
      <section className="relative grid min-h-screen place-items-center overflow-hidden">
        <Hero3D className="pointer-events-none absolute inset-0 opacity-80" />
        <div className="relative z-10 px-6 text-center">
          <Reveal>
            <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
              Your Brand, in Motion
            </h1>
          </Reveal>
          <Reveal className="mt-6">
            <p className="mx-auto max-w-xl text-lg text-white/70">
              An animated web starter — 3D, scroll motion, page transitions, and
              performance patterns, ready to build on.
            </p>
          </Reveal>
          <Reveal className="mt-10" variants={scaleIn}>
            <a
              href="#features"
              className="inline-block rounded-full bg-white px-6 py-3 font-medium text-neutral-950"
            >
              Explore
            </a>
          </Reveal>
        </div>
      </section>

      {/* Scroll-reveal section */}
      <section id="features" className="mx-auto max-w-3xl px-6 py-32">
        <Reveal>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Reusable, performant building blocks
          </h2>
        </Reveal>
        <Reveal className="mt-4">
          <p className="text-lg leading-relaxed text-white/60">
            Each block animates in once as it enters the viewport and respects
            the visitor&apos;s reduced-motion setting. The 3D hero is lazy-loaded
            client-side with a capped pixel ratio, so the page stays fast on
            mobile. Drop in your own sections — the motion presets and 3D scene
            are reusable across every project.
          </p>
        </Reveal>
      </section>
    </main>
  );
}
