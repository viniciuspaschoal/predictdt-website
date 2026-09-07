"use client";

import { ContactShadows, Line } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { IndustrialMotor } from "@/components/three/IndustrialMotor";

const MODEL_ROTATION: [number, number, number] = [-0.08, -0.34, 0];
const MODEL_SCALE = 1.27;
const ROOT_POSITION: [number, number, number] = [-0.08, 0.52, 0];

const sensorPoints = [
  { key: "current", point: new THREE.Vector3(-0.28, 1.16, 0.28), color: "#86b39b" },
  { key: "temperature", point: new THREE.Vector3(-0.72, 0.34, 0.78), color: "#28aa9a" },
  { key: "rotation", point: new THREE.Vector3(1.42, -0.02, 1.66), color: "#55c7b7" },
];

function setOverlayOpacity(group: THREE.Group | null, opacity: number) {
  if (!group) return;
  group.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => {
      if (material.userData.overlayBaseOpacity === undefined) material.userData.overlayBaseOpacity = material.opacity;
      material.transparent = true;
      material.depthWrite = false;
      material.opacity = material.userData.overlayBaseOpacity * opacity;
      if (material instanceof THREE.MeshStandardMaterial) material.emissiveIntensity = Math.min(material.emissiveIntensity, 0.045);
    });
  });
}

function SensorPoints() {
  return <group>{sensorPoints.map((sensor) => <group key={sensor.key} position={sensor.point}>
    <mesh><sphereGeometry args={[0.038, 16, 16]} /><meshBasicMaterial color={sensor.color} toneMapped={false} /></mesh>
    <mesh><torusGeometry args={[0.09, 0.008, 8, 30]} /><meshBasicMaterial color={sensor.color} transparent opacity={0.38} toneMapped={false} /></mesh>
  </group>)}</group>;
}

function TechnicalOverlay() {
  return <group position={[0.08, 0.06, 0.78]}>
    <Line points={[[ -2.05, -1.02, 0], [-2.05, -1.22, 0], [-1.72, -1.22, 0]]} color="#4ebaaa" lineWidth={0.42} transparent opacity={0.26} />
    <Line points={[[1.92, 1.12, 0], [2.16, 1.12, 0], [2.16, 0.86, 0]]} color="#4ebaaa" lineWidth={0.42} transparent opacity={0.26} />
    <Line points={[[ -.72, 1.27, 0], [.88, 1.27, 0]]} color="#4ebaaa" lineWidth={0.36} transparent opacity={0.18} />
  </group>;
}

function IntegratedTwin() {
  const overlay = useRef<THREE.Group>(null);
  const reducedMotion = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  useLayoutEffect(() => {
    if (!overlay.current) return;
    if (reducedMotion) overlay.current.position.set(0.27, 0.055, 0.1);
    setOverlayOpacity(overlay.current, reducedMotion ? 0.14 : 0);
  }, [reducedMotion]);

  useFrame(({ clock }, delta) => {
    if (!overlay.current || reducedMotion) return;
    const reveal = THREE.MathUtils.smoothstep(clock.elapsedTime, 0.35, 1.55);
    const eased = reveal * reveal * (3 - 2 * reveal);
    overlay.current.position.x = THREE.MathUtils.damp(overlay.current.position.x, 0.27 * eased, 4, delta);
    overlay.current.position.y = THREE.MathUtils.damp(overlay.current.position.y, 0.055 * eased, 4, delta);
    overlay.current.position.z = THREE.MathUtils.damp(overlay.current.position.z, 0.1 * eased, 4, delta);
    setOverlayOpacity(overlay.current, 0.14 * reveal);
  });

  return <group position={ROOT_POSITION} rotation={MODEL_ROTATION} scale={MODEL_SCALE}>
    <IndustrialMotor presentation physicalEmphasis />
    <SensorPoints />
    <group ref={overlay} renderOrder={2}>
      <IndustrialMotor digital presentation accent="#3fae9e" />
      <TechnicalOverlay />
    </group>
  </group>;
}

export function DigitalTwinScene() {
  return <Canvas camera={{ position: [6.45, 3.05, 9.85], fov: 32, near: 0.1, far: 80 }} dpr={[1, 1.4]} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
    <ambientLight intensity={0.46} />
    <hemisphereLight args={["#d6dfdc", "#020504", 0.72]} />
    <spotLight position={[4.8, 7.8, 5.8]} intensity={12.6} angle={0.42} penumbra={0.94} color="#f2f5f2" />
    <spotLight position={[-4.5, 2.2, 5.5]} intensity={2.75} angle={0.5} penumbra={1} color="#839a92" />
    <directionalLight position={[-5, 3.5, -4]} intensity={1.55} color="#248f82" />
    <directionalLight position={[5, 1.2, -3]} intensity={0.86} color="#b6c1bd" />
    <directionalLight position={[1.5, 2.2, 7]} intensity={2.65} color="#d9e0dd" />
    <IntegratedTwin />
    <ContactShadows position={[0, -0.74, 0]} opacity={0.48} scale={10} blur={3} far={5.5} color="#000000" />
  </Canvas>;
}
