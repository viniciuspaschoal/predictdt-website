"use client";

import { ContactShadows } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { MutableRefObject } from "react";
import * as THREE from "three";
import { PredictEdgeModel } from "./PredictEdgeModel";

export function PredictEdgeScene({ progress, reducedMotion }: { progress: MutableRefObject<number>; reducedMotion: boolean }) {
  return <Canvas camera={{ position: [0, 4.2, 11.4], fov: 32, near: 0.1, far: 100 }} dpr={[1, 1.55]} gl={{ antialias: true, powerPreference: "high-performance", alpha: true }} onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.32; }}>
    <ambientLight intensity={0.62} />
    <hemisphereLight args={["#d7e0dc", "#07100e", 1.08]} />
    <spotLight position={[-3.2, 7.6, 6.4]} intensity={11.8} angle={0.48} penumbra={0.92} color="#f4f1ea" castShadow={false} />
    <directionalLight position={[4.6, 2.4, -2.4]} intensity={2.1} color="#d9e1de" />
    <directionalLight position={[-4.2, 1.4, -4.6]} intensity={1.05} color="#1aa69f" />
    <pointLight position={[0, -1.2, 5]} intensity={0.72} color="#54d6c3" distance={14} />
    <PredictEdgeModel progress={progress} reducedMotion={reducedMotion} />
    <ContactShadows position={[0, -1.55, 0]} opacity={0.44} scale={10} blur={3.2} far={5} color="#000000" />
  </Canvas>;
}
