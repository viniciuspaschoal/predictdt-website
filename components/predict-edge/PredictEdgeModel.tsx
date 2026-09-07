"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useThree } from "@react-three/fiber";
import { MutableRefObject, Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { PredictEdgeBaseShell, PredictEdgeLidShell } from "./PredictEdgeShell";

type ModelProps = { progress: MutableRefObject<number>; reducedMotion: boolean };
const ease = (a: number, b: number, value: number) => {
  const x = THREE.MathUtils.clamp((value - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};

function Fastener({ position, recessed = false }: { position: [number, number, number]; recessed?: boolean }) {
  return <group position={position}>
    {recessed && <mesh><cylinderGeometry args={[0.14, 0.14, 0.035, 28]} /><meshStandardMaterial color="#080b0a" roughness={0.62} /></mesh>}
    <mesh position={[0, 0.024, 0]}><cylinderGeometry args={[0.068, 0.068, 0.045, 24]} /><meshStandardMaterial color="#151b1a" metalness={0.68} roughness={0.34} /></mesh>
    <mesh position={[0, 0.049, 0]}><boxGeometry args={[0.075, 0.012, 0.012]} /><meshStandardMaterial color="#69716e" metalness={0.9} roughness={0.2} /></mesh>
  </group>;
}

function TerminalBlock({ position, count = 4, rotation = [0, 0, 0] }: { position: [number, number, number]; count?: number; rotation?: [number, number, number] }) {
  const width = count * 0.23;
  return <group position={position} rotation={rotation}>
    <RoundedBox args={[width, 0.34, 0.42]} radius={0.035} smoothness={3}><meshStandardMaterial color="#19784d" roughness={0.69} /></RoundedBox>
    {Array.from({ length: count }).map((_, index) => {
      const x = -width / 2 + 0.115 + index * 0.23;
      return <group key={index} position={[x, 0.18, 0]}>
        <mesh><cylinderGeometry args={[0.047, 0.047, 0.035, 14]} /><meshStandardMaterial color="#9b9c91" metalness={0.68} roughness={0.3} /></mesh>
        <mesh position={[0, -0.03, 0.21]}><boxGeometry args={[0.13, 0.13, 0.03]} /><meshStandardMaterial color="#0a2e20" /></mesh>
      </group>;
    })}
  </group>;
}

function PinRows({ width, z }: { width: number; z: number }) {
  const count = Math.floor(width / 0.23);
  return <>{Array.from({ length: count }).map((_, index) => <mesh key={index} position={[-width / 2 + index * 0.23 + 0.1, 0, z]}><boxGeometry args={[0.055, 0.12, 0.055]} /><meshStandardMaterial color="#d0ae55" metalness={0.72} roughness={0.3} /></mesh>)}</>;
}

function Capacitor({ position, color = "#712c24", height = 0.42 }: { position: [number, number, number]; color?: string; height?: number }) {
  return <mesh position={position}><cylinderGeometry args={[0.095, 0.095, height, 18]} /><meshStandardMaterial color={color} metalness={0.25} roughness={0.5} /></mesh>;
}

function LidBrand() {
  const brand = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 256;
    const context = canvas.getContext("2d");

    if (context) {
      context.textBaseline = "middle";
      context.font = "700 160px Arial, sans-serif";
      const predictWidth = context.measureText("Predict").width;
      context.font = "800 160px Arial, sans-serif";
      const dtWidth = context.measureText("DT").width;
      const startX = (canvas.width - predictWidth - dtWidth) / 2;

      context.font = "700 160px Arial, sans-serif";
      context.fillStyle = "#f4f6f5";
      context.fillText("Predict", startX, canvas.height / 2 + 4);
      context.font = "800 160px Arial, sans-serif";
      context.fillStyle = "#527a20";
      context.fillText("DT", startX + predictWidth, canvas.height / 2 + 4);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }, []);

  useEffect(() => () => brand.dispose(), [brand]);

  return <mesh position={[0, 0.54, 0.12]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
    <planeGeometry args={[2.25, 0.5625]} />
    <meshBasicMaterial
      map={brand}
      transparent
      depthWrite={false}
      polygonOffset
      polygonOffsetFactor={-2}
      toneMapped={false}
    />
  </mesh>;
}

export function PredictEdgeModel({ progress, reducedMotion }: ModelProps) {
  const viewportWidth = useThree((state) => state.viewport.width);
  const responsiveScale = THREE.MathUtils.clamp(viewportWidth / 7.2, 0.68, 1);
  const assembly = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null);
  const base = useRef<THREE.Group>(null);
  const electronics = useRef<THREE.Group>(null);
  const controller = useRef<THREE.Group>(null);
  const communication = useRef<THREE.Group>(null);
  const terminals = useRef<THREE.Group>(null);

  useFrame(() => {
    const p = reducedMotion ? 0.16 : progress.current;
    const entry = ease(0.018, 0.205, p);
    const opening = ease(0.22, 0.42, p) * (1 - ease(0.78, 0.9, p));
    const explode = ease(0.41, 0.54, p) * (1 - ease(0.7, 0.81, p));
    const frontal = ease(0.9, 0.975, p);
    const handoff = ease(0.985, 1, p);
    // Vista explodida contida: o conjunto aberto precisa continuar lendo como um único produto.
    if (lid.current) lid.current.position.y = 0.38 + opening * 1.35;
    if (base.current) base.current.position.y = -0.44 - opening * 0.42;
    if (electronics.current) electronics.current.position.y = 0.02 + opening * 0.18;
    if (controller.current) {
      controller.current.position.x = 0.38 + explode * 0.17;
      controller.current.position.y = 0.23 + explode * 0.22;
    }
    if (communication.current) {
      communication.current.position.x = -1.55 - explode * 0.18;
      communication.current.position.y = 0.22 + explode * 0.12;
    }
    if (terminals.current) terminals.current.position.z = 1.23 + explode * 0.14;
    if (assembly.current) {
      const entryRotationY = THREE.MathUtils.lerp(-0.62, -0.47, entry);
      const entryRotationX = THREE.MathUtils.lerp(-0.2, -0.14, entry);
      assembly.current.rotation.y = THREE.MathUtils.lerp(entryRotationY, 0, frontal);
      assembly.current.rotation.x = THREE.MathUtils.lerp(entryRotationX, 0, frontal);
      const presentationScale = THREE.MathUtils.lerp(0.48, 0.88, entry);
      const scale = THREE.MathUtils.lerp(presentationScale, 0.56, handoff) * responsiveScale;
      assembly.current.scale.setScalar(scale);
      const entryX = THREE.MathUtils.lerp(0.38, 0.2, entry);
      const entryY = THREE.MathUtils.lerp(-0.36, -0.08, entry);
      assembly.current.position.x = THREE.MathUtils.lerp(entryX, 0, handoff);
      assembly.current.position.y = THREE.MathUtils.lerp(entryY, -0.28, handoff);
    }
  });

  return <group ref={assembly} rotation={[-0.14, -0.47, 0]} position={[0.2, -0.08, 0]} scale={0.94}>
    <group ref={base} position={[0, -0.44, 0]}>
      <Suspense fallback={<RoundedBox args={[5.95, 0.72, 4.32]} radius={0.12} smoothness={5}><meshStandardMaterial color="#151a18" roughness={0.72} metalness={0.035} /></RoundedBox>}>
        <PredictEdgeBaseShell />
      </Suspense>
      <mesh position={[0, 0.06, 2.17]}><boxGeometry args={[5.15, 0.5, 0.07]} /><meshStandardMaterial color="#111716" roughness={0.5} /></mesh>
      <group position={[-1.42, 0.05, 2.23]}>
        <RoundedBox args={[0.86, 0.52, 0.12]} radius={0.055} smoothness={3}><meshStandardMaterial color="#030505" roughness={0.35} /></RoundedBox>
        <mesh position={[0, 0, 0.075]}><boxGeometry args={[0.58, 0.31, 0.025]} /><meshStandardMaterial color="#bd9941" metalness={0.7} roughness={0.28} /></mesh>
        {[-0.22, -0.08, 0.08, 0.22].map((x) => <mesh key={x} position={[x, -0.1, 0.095]}><boxGeometry args={[0.06, 0.035, 0.02]} /><meshBasicMaterial color="#e3b84d" /></mesh>)}
      </group>
      <TerminalBlock position={[0.18, 0.06, 2.27]} count={4} />
      <RoundedBox position={[1.43, 0.06, 2.25]} args={[0.56, 0.25, 0.11]} radius={0.09} smoothness={4}><meshStandardMaterial color="#050807" metalness={0.28} roughness={0.42} /></RoundedBox>
      <mesh position={[0, 0.07, 2.22]}><boxGeometry args={[0.82, 0.028, 0.035]} /><meshStandardMaterial color="#17d2b5" emissive="#00a58c" emissiveIntensity={2.2} toneMapped={false} /></mesh>
      {[[-2.4, -1.62], [2.4, -1.62], [-2.4, 1.62], [2.4, 1.62]].map(([x, z], index) => <mesh key={index} position={[x, -0.43, z]}><cylinderGeometry args={[0.14, 0.17, 0.14, 22]} /><meshStandardMaterial color="#060808" roughness={0.72} /></mesh>)}
    </group>

    <group ref={electronics} position={[0, 0.02, 0]}>
      <RoundedBox args={[5.18, 0.14, 3.5]} radius={0.1} smoothness={3}><meshStandardMaterial color="#26392d" roughness={0.72} metalness={0.08} /></RoundedBox>
      <RoundedBox position={[0.04, 0.1, 0.05]} args={[4.65, 0.05, 3.08]} radius={0.05} smoothness={2}><meshStandardMaterial color="#1b2b22" roughness={0.8} /></RoundedBox>
      {[-2.24, 2.24].flatMap((x) => [-1.38, 1.38].map((z) => <Fastener key={`${x}-${z}`} position={[x, 0.15, z]} />))}

      <group ref={communication} position={[-1.55, 0.22, 0.05]}>
        <RoundedBox args={[1.36, 0.12, 2.55]} radius={0.055} smoothness={3}><meshStandardMaterial color="#9f2824" roughness={0.58} metalness={0.12} /></RoundedBox>
        <mesh position={[0, 0.13, -0.15]}><boxGeometry args={[0.64, 0.2, 0.72]} /><meshStandardMaterial color="#111615" metalness={0.28} roughness={0.4} /></mesh>
        {[-0.44, 0.42].map((x) => <RoundedBox key={x} position={[x, 0.2, -0.92]} args={[0.28, 0.28, 0.36]} radius={0.035} smoothness={2}><meshStandardMaterial color="#111817" roughness={0.44} /></RoundedBox>)}
        <Capacitor position={[0.37, 0.29, 0.4]} />
        <TerminalBlock position={[0, 0.18, 1.08]} count={3} />
        {[[-0.43, 0.52], [-0.4, 0.06], [0.38, 0.12]].map(([x, z], index) => <mesh key={index} position={[x, 0.18, z]}><boxGeometry args={[0.16, 0.09, 0.22]} /><meshStandardMaterial color="#0b1110" roughness={0.36} /></mesh>)}
      </group>

      <group ref={controller} position={[0.38, 0.23, -0.24]}>
        <RoundedBox args={[2.15, 0.13, 2.38]} radius={0.06} smoothness={3}><meshStandardMaterial color="#111716" roughness={0.5} metalness={0.15} /></RoundedBox>
        <RoundedBox position={[0.05, 0.17, -0.1]} args={[1.42, 0.23, 1.34]} radius={0.055} smoothness={3}><meshStandardMaterial color="#aeb2ad" metalness={0.76} roughness={0.28} /></RoundedBox>
        <mesh position={[0.05, 0.294, -0.12]}><boxGeometry args={[0.82, 0.012, 0.36]} /><meshStandardMaterial color="#c2c8c3" metalness={0.55} roughness={0.42} /></mesh>
        <PinRows width={1.95} z={1.09} /><PinRows width={1.95} z={-1.09} />
        <mesh position={[0.76, 0.18, 0.85]}><boxGeometry args={[0.2, 0.17, 0.3]} /><meshStandardMaterial color="#060908" /></mesh>
      </group>

      <group ref={terminals} position={[1.72, 0.2, 1.23]}>
        <TerminalBlock position={[0, 0, 0]} count={4} rotation={[0, 0, 0]} />
      </group>
      <Capacitor position={[1.55, 0.38, -0.92]} color="#5f201d" height={0.5} />
      <Capacitor position={[1.92, 0.32, -0.82]} color="#202c29" height={0.38} />
      {[-0.32, 0.12, 0.55].map((x, index) => <mesh key={x} position={[x, 0.25, 1.24]}><boxGeometry args={[0.25, 0.23 + index * 0.03, 0.3]} /><meshStandardMaterial color="#070b0a" metalness={0.2} roughness={0.38} /></mesh>)}
      {[0, 1].map((item) => <group key={item} position={[2.15 - item * 0.34, 0.27, 0.52]}><mesh><cylinderGeometry args={[0.07, 0.07, 0.22, 18]} /><meshStandardMaterial color="#d7dfda" transparent opacity={0.65} roughness={0.15} /></mesh><pointLight position={[0, 0.15, 0]} intensity={0.25} color={item ? "#e9b85d" : "#20d7b8"} distance={0.8} /></group>)}
    </group>

    <group ref={lid} position={[0, 0.38, 0]}>
      <Suspense fallback={<RoundedBox args={[6.02, 0.92, 4.4]} radius={0.12} smoothness={5}><meshStandardMaterial color="#202725" roughness={0.72} metalness={0.035} /></RoundedBox>}>
        <PredictEdgeLidShell />
      </Suspense>
      <LidBrand />
      {[-2.5, 2.5].flatMap((x) => [-1.72, 1.72].map((z) => <Fastener key={`lid-${x}-${z}`} position={[x, 0.48, z]} recessed />))}
    </group>
  </group>;
}
