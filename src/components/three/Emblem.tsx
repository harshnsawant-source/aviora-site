"use client";
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, Float, Environment } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";

function Model() {
  const { scene } = useGLTF("/aivora-emblem.glb");
  return <primitive object={scene} scale={1.6} />;
}
useGLTF.preload("/aivora-emblem.glb");

export default function Emblem() {
  const reduce = useReducedMotion();
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4], fov: 45 }} frameloop={reduce ? "demand" : "always"}>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 3]} intensity={40} color="#ff2a3c" />
      <pointLight position={[-3, -2, 2]} intensity={25} color="#00e5ff" />
      <Suspense fallback={null}>
        <Float speed={reduce ? 0 : 1.2} rotationIntensity={reduce ? 0 : 0.6} floatIntensity={reduce ? 0 : 0.8}>
          <Model />
        </Float>
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
