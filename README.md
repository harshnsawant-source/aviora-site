# Animated Web Starter

A reusable starting point for **high-end animated client sites** — 3D, scroll
motion, and page transitions — with the performance and accessibility patterns
already baked in, so each new project starts well past zero.

Stack: **Next.js (App Router) · TypeScript · Tailwind · Framer Motion · Three.js
/ React Three Fiber + drei.**

## Use it for a new project

```bash
node scripts/new-project.mjs my-client-site
cd ../my-client-site
npm install
npm run dev          # http://localhost:3000
```

## What's in the box (reusable building blocks)

| Piece | File | What it does |
|---|---|---|
| Motion presets | `src/components/motion/variants.ts` | `fadeUp` / `fadeIn` / `scaleIn` / `stagger` — compose, don't re-tune easings |
| Scroll reveal | `src/components/Reveal.tsx` | animates children in once on scroll; respects reduced-motion |
| 3D hero | `src/components/three/Hero3D.tsx` + `Scene.tsx` | lazy, client-only WebGL scene (capped DPR, demand-frameloop when reduced-motion) |
| Page transitions | `src/components/PageTransition.tsx` + `app/template.tsx` | soft entrance per route |

**Performance patterns built in:** the 3D scene is `ssr:false` + lazy-loaded
(keeps it out of the initial bundle and off the server), pixel ratio is capped
at 1.5 (retina/mobile), and the render loop stops for reduced-motion users.

**Accessibility:** every animation checks `useReducedMotion()` and renders
statically when the visitor prefers reduced motion.

## The asset pipeline (where the visuals come from)

The *creative* assets are made with external tools, then dropped in here:
1. **Generate imagery** — Midjourney / Flux / Stable Diffusion.
2. **Add motion** — Runway / Pika / Kling (image→video), or Rive / Lottie for
   lightweight interactive animation, or a 3D model (`.glb`) from Spline / Blender.
3. **Integrate** — video into a section, `.glb` via a drei `useGLTF` loader
   (add a `ModelViewer` alongside `Hero3D` when you have a model), Lottie via a
   player component. Keep heavy media lazy-loaded, like the 3D hero.

Marketing-site assets aren't confidential, so cloud creative tools are fine here.

## Extend

Add a new animated section: wrap it in `<Reveal>` (optionally pass a different
preset, e.g. `variants={scaleIn}`). Add a model: create `ModelViewer` mirroring
`Hero3D` (a `dynamic(..., { ssr:false })` wrapper around a drei `useGLTF` scene).
Grow this library every project — project #5 should be half-built from #1–#4.
