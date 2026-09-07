"use client";

import { RoundedBox } from "@react-three/drei";

function GraphiteMaterial({ tone = "base" }: { tone?: "base" | "lid" }) {
  const colors = { base: "#151a18", lid: "#202725" };
  return <meshStandardMaterial color={colors[tone]} roughness={0.72} metalness={0.035} />;
}

/** Metade inferior: um paralelepípedo simples, sem abas ou molduras externas. */
export function PredictEdgeBaseShell() {
  return <RoundedBox args={[5.95, 0.72, 4.32]} radius={0.12} smoothness={5} castShadow receiveShadow><GraphiteMaterial tone="base" /></RoundedBox>;
}

/** Metade superior: caixa lisa e opaca que esconde a eletrônica quando fechada. */
export function PredictEdgeLidShell() {
  return <RoundedBox args={[6.02, 0.92, 4.4]} radius={0.12} smoothness={5} castShadow receiveShadow><GraphiteMaterial tone="lid" /></RoundedBox>;
}
