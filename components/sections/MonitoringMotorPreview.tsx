"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping } from "three";
import { MotorTwinGlyph } from "@/components/digital-twin/MotorTwinGlyph";
import { IndustrialMotor } from "@/components/three/IndustrialMotor";
import { useWebGLAvailable } from "@/components/three/useWebGLAvailable";

export function MonitoringMotorPreview() {
  const webgl = useWebGLAvailable();

  if (!webgl) {
    return (
      <div className="console-motor-fallback">
        <MotorTwinGlyph mode="overlay" active />
      </div>
    );
  }

  return (
    <Canvas
      camera={{ position: [5.7, 2.8, 7.4], fov: 31, near: 0.1, far: 50 }}
      dpr={[1, 1.35]}
      frameloop="demand"
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: ACESFilmicToneMapping,
      }}
    >
      <ambientLight intensity={1.05} />
      <hemisphereLight args={["#ffffff", "#bfc9c5", 1.45]} />
      <spotLight position={[4.5, 7, 5.5]} intensity={13} angle={0.46} penumbra={0.9} color="#ffffff" />
      <directionalLight position={[-4, 3, 4]} intensity={2.2} color="#81d7cc" />
      <directionalLight position={[4, 1, -3]} intensity={1.4} color="#dce5e1" />
      <IndustrialMotor
        presentation
        physicalEmphasis
        accent="#18a89c"
        position={[-0.08, 0.44, 0]}
        rotation={[-0.08, 0.44, 0]}
        scale={0.82}
      />
      <ContactShadows position={[-0.18, -0.58, 0]} opacity={0.2} scale={7} blur={2.8} far={4.5} color="#60706b" />
    </Canvas>
  );
}
