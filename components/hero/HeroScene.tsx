"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { ACESFilmicToneMapping } from "three";
import { IndustrialMotor } from "@/components/three/IndustrialMotor";

function ResponsiveHeroMotor() {
  const viewportWidth = useThree((state) => state.viewport.width);
  const scale = Math.min(0.82, Math.max(0.66, viewportWidth / 5.2));

  return (
    <IndustrialMotor
      presentation
      accent="#1aa69f"
      position={[-0.08, viewportWidth < 4.4 ? -0.34 : 0.45, 0]}
      rotation={[-0.07, 0.42, 0]}
      scale={scale}
    />
  );
}

export function HeroScene() {
  return (
    <Canvas
      frameloop="always"
      camera={{ position: [5.4, 2.7, 6.4], fov: 30, near: 0.1, far: 80 }}
      dpr={[1, 1.45]}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true, toneMapping: ACESFilmicToneMapping }}
    >
      <ambientLight intensity={0.34} />
      <hemisphereLight args={["#d9e2de", "#020504", 0.72]} />
      <spotLight position={[4.8, 7.8, 5.8]} intensity={13.2} angle={0.39} penumbra={0.92} color="#f5f7f4" />
      <spotLight position={[-4.5, 2.2, 5.5]} intensity={3.1} angle={0.5} penumbra={1} color="#8ca69d" />
      <directionalLight position={[-5, 3.5, -4]} intensity={1.78} color="#1aa69f" />
      <directionalLight position={[5, 1.2, -3]} intensity={1.12} color="#c7cfcb" />
      <directionalLight position={[1, -1, 5]} intensity={0.92} color="#edf0ed" />
      <ResponsiveHeroMotor />
      <ContactShadows position={[-0.23, -0.6, 0]} opacity={0.66} scale={6.8} blur={2.25} far={4.6} color="#000000" />
    </Canvas>
  );
}
