"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { Mesh } from "three";

function Blob({ animate }: { animate: boolean }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (animate && ref.current) ref.current.rotation.y += delta * 0.25;
  });
  return (
    <Float
      speed={animate ? 1.5 : 0}
      rotationIntensity={animate ? 1 : 0}
      floatIntensity={animate ? 1.2 : 0}
    >
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.4, 12]} />
        <MeshDistortMaterial
          color="#6d5dfc"
          distort={animate ? 0.35 : 0}
          speed={animate ? 1.4 : 0}
          roughness={0.15}
          metalness={0.2}
        />
      </mesh>
    </Float>
  );
}

// Default export so it can be lazy-loaded client-only via next/dynamic.
export default function Scene() {
  const reduce = useReducedMotion();
  const animate = !reduce;
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      dpr={[1, 1.5]}                       // cap pixel ratio — perf on retina/mobile
      frameloop={animate ? "always" : "demand"}  // stop the render loop if reduced-motion
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 3]} intensity={1.4} />
      <Blob animate={animate} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
