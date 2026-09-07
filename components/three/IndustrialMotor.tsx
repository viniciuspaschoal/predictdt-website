"use client";

import { RoundedBox } from "@react-three/drei";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

type MotorProps = ThreeElements["group"] & {
  digital?: boolean;
  accent?: string;
  presentation?: boolean;
  physicalEmphasis?: boolean;
};

const finAngles = Array.from({ length: 12 }, (_, index) => (index / 12) * Math.PI * 2);
const flangeAngles = Array.from({ length: 6 }, (_, index) => (index / 6) * Math.PI * 2);
const bearingAngles = Array.from({ length: 8 }, (_, index) => (index / 8) * Math.PI * 2);
const inspectionBolts = [
  [-0.27, -0.18],
  [-0.27, 0.18],
  [0.27, -0.18],
  [0.27, 0.18],
];

export function IndustrialMotor({ digital = false, accent = "#22b7a1", presentation = false, physicalEmphasis = false, ...props }: MotorProps) {
  const outputShaft = useRef<Group>(null);
  const reducedMotion = useRef(typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useFrame((_, delta) => {
    if (presentation && !reducedMotion.current && outputShaft.current) {
      outputShaft.current.rotation.z -= delta * 0.42;
    }
  });

  const motorCast = digital ? "#2bc8b2" : physicalEmphasis ? "#45524e" : presentation ? "#394742" : "#24302d";
  const gearboxCast = digital ? "#239d8c" : physicalEmphasis ? "#39443f" : presentation ? "#303b37" : "#1d2724";
  const ribColor = digital ? "#1a8c7c" : physicalEmphasis ? "#252f2c" : presentation ? "#202a27" : "#111817";
  const seamColor = digital ? "#59dac8" : physicalEmphasis ? "#69746f" : presentation ? "#596560" : "#3a4541";
  const steel = digital ? "#72e3d4" : physicalEmphasis ? "#d6dcda" : presentation ? "#c9cfcc" : "#7b8582";
  const steelDark = digital ? "#3bb9a7" : physicalEmphasis ? "#7a8680" : presentation ? "#68746f" : "#4f5956";
  const materialProps = digital
    ? { wireframe: true, transparent: true, opacity: 0.62, emissive: accent, emissiveIntensity: 0.16 }
    : { roughness: presentation ? 0.46 : 0.5, metalness: presentation ? 0.32 : 0.28 };

  return (
    <group {...props}>
      {/* Motor elétrico — eixo longitudinal em X */}
      <group position={[-0.72, 0.02, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
          <cylinderGeometry args={[0.72, 0.72, 2.5, 48]} />
          <meshStandardMaterial color={motorCast} {...materialProps} />
        </mesh>

        {/* Aletas longitudinais de refrigeração */}
        {finAngles.map((angle, index) => (
          <RoundedBox
            key={index}
            args={[2.18, 0.075, 0.17]}
            radius={0.025}
            smoothness={2}
            position={[0, Math.cos(angle) * 0.755, Math.sin(angle) * 0.755]}
            rotation={[angle, 0, 0]}
            castShadow
          >
            <meshStandardMaterial color={ribColor} {...materialProps} />
          </RoundedBox>
        ))}

        {/* Tampa traseira e proteção do ventilador */}
        <mesh position={[-1.34, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.78, 0.74, 0.28, 48]} />
          <meshStandardMaterial color={ribColor} {...materialProps} />
        </mesh>
        <mesh position={[-1.55, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.63, 0.7, 0.18, 48]} />
          <meshStandardMaterial color={motorCast} {...materialProps} />
        </mesh>
        {[0.26, 0.46, 0.62].map((radius) => (
          <mesh key={radius} position={[-1.65, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[radius, 0.018, 6, 40]} />
            <meshStandardMaterial color={seamColor} {...materialProps} />
          </mesh>
        ))}

        {/* Tampa dianteira do motor */}
        <mesh position={[1.33, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.76, 0.7, 0.24, 48]} />
          <meshStandardMaterial color={ribColor} {...materialProps} />
        </mesh>
        <mesh position={[1.48, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.44, 0.44, 0.14, 40]} />
          <meshStandardMaterial color={seamColor} {...materialProps} />
        </mesh>

        {/* Anéis de separação da carcaça e fixações da tampa dianteira */}
        {[-1.16, 1.15].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.735, 0.026, 8, 48]} />
            <meshStandardMaterial color={seamColor} {...materialProps} />
          </mesh>
        ))}
        {bearingAngles.map((angle, index) => (
          <mesh
            key={`motor-bolt-${index}`}
            position={[1.57, Math.cos(angle) * 0.53, Math.sin(angle) * 0.53]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.035, 0.035, 0.055, 6]} />
            <meshStandardMaterial color={steelDark} metalness={0.7} roughness={0.3} wireframe={digital} />
          </mesh>
        ))}

        {/* Placa técnica e prensa-cabo */}
        <RoundedBox position={[-0.42, 0.17, 0.775]} args={[0.68, 0.34, 0.035]} radius={0.018} smoothness={2}>
          <meshStandardMaterial color={steelDark} metalness={0.66} roughness={0.3} wireframe={digital} />
        </RoundedBox>
        {[-0.69, -0.16].flatMap((x) =>
          [0.05, 0.29].map((y) => (
            <mesh key={`plate-${x}-${y}`} position={[x, y, 0.802]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.018, 0.018, 0.022, 10]} />
              <meshStandardMaterial color={steel} metalness={0.82} roughness={0.22} wireframe={digital} />
            </mesh>
          )),
        )}
        <mesh position={[-0.82, 0.92, 0.46]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.105, 0.13, 0.22, 24]} />
          <meshStandardMaterial color={steelDark} metalness={0.56} roughness={0.38} wireframe={digital} />
        </mesh>
        <mesh position={[-0.82, 0.92, 0.59]}>
          <torusGeometry args={[0.09, 0.018, 8, 24]} />
          <meshStandardMaterial color={seamColor} {...materialProps} />
        </mesh>

        {/* Caixa de ligação elétrica */}
        <RoundedBox position={[-0.28, 0.9, 0]} args={[0.94, 0.34, 0.72]} radius={0.065} smoothness={4} castShadow>
          <meshStandardMaterial color={ribColor} {...materialProps} />
        </RoundedBox>
        <RoundedBox position={[-0.28, 1.1, 0]} args={[0.78, 0.07, 0.59]} radius={0.025} smoothness={3}>
          <meshStandardMaterial color={steelDark} {...materialProps} />
        </RoundedBox>
        {inspectionBolts.map(([x, z], index) => (
          <mesh key={index} position={[-0.28 + x, 1.145, z]}>
            <cylinderGeometry args={[0.025, 0.025, 0.035, 14]} />
            <meshStandardMaterial color={steel} metalness={0.82} roughness={0.24} wireframe={digital} />
          </mesh>
        ))}

        {/* Pés fundidos do motor */}
        {[-0.72, 0.68].map((x) => (
          <group key={x} position={[x, -0.82, 0]}>
            <RoundedBox args={[0.58, 0.2, 1.08]} radius={0.045} smoothness={3} castShadow>
              <meshStandardMaterial color={ribColor} {...materialProps} />
            </RoundedBox>
            {[-0.39, 0.39].map((z) => (
              <mesh key={z} position={[0, -0.12, z]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.065, 0.065, 0.08, 18]} />
                <meshStandardMaterial color={steelDark} metalness={0.72} roughness={0.3} wireframe={digital} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Acoplamento entre motor e redutor */}
      <group position={[0.7, 0.02, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.52, 36]} />
          <meshStandardMaterial color={ribColor} {...materialProps} />
        </mesh>
        {[-0.23, 0.23].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.43, 0.035, 8, 36]} />
            <meshStandardMaterial color={seamColor} {...materialProps} />
          </mesh>
        ))}
      </group>

      {/* Redutor — carcaça compacta com flange frontal em Z */}
      <group position={[1.42, -0.02, 0.03]}>
        <RoundedBox args={[1.34, 1.48, 1.26]} radius={0.15} smoothness={6} castShadow receiveShadow>
          <meshStandardMaterial color={gearboxCast} {...materialProps} />
        </RoundedBox>
        <RoundedBox position={[0, -0.56, 0]} args={[1.28, 0.38, 1.38]} radius={0.085} smoothness={4} castShadow>
          <meshStandardMaterial color={ribColor} {...materialProps} />
        </RoundedBox>

        {/* Reforços fundidos laterais */}
        {[-0.46, 0, 0.46].map((x) => (
          <RoundedBox key={x} position={[x, -0.02, -0.69]} args={[0.085, 1.08, 0.08]} radius={0.018} smoothness={2}>
            <meshStandardMaterial color={seamColor} {...materialProps} />
          </RoundedBox>
        ))}
        {[-0.5, 0.5].map((y) => (
          <RoundedBox key={y} position={[0, y, -0.695]} args={[1.12, 0.075, 0.075]} radius={0.018} smoothness={2}>
            <meshStandardMaterial color={seamColor} {...materialProps} />
          </RoundedBox>
        ))}

        {/* Tampa lateral do mancal — quebra a massa da carcaça do redutor */}
        <mesh position={[0.72, 0.05, -0.02]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.43, 0.43, 0.1, 40]} />
          <meshStandardMaterial color={ribColor} {...materialProps} />
        </mesh>
        <mesh position={[0.785, 0.05, -0.02]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.36, 0.026, 8, 40]} />
          <meshStandardMaterial color={seamColor} {...materialProps} />
        </mesh>
        {bearingAngles.map((angle, index) => (
          <mesh
            key={`bearing-${index}`}
            position={[0.795, 0.05 + Math.cos(angle) * 0.31, -0.02 + Math.sin(angle) * 0.31]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.028, 0.028, 0.045, 6]} />
            <meshStandardMaterial color={steelDark} metalness={0.72} roughness={0.28} wireframe={digital} />
          </mesh>
        ))}

        {/* Colar de entrada vindo do motor */}
        <mesh position={[-0.83, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.46, 0.46, 0.3, 40]} />
          <meshStandardMaterial color={ribColor} {...materialProps} />
        </mesh>
        <mesh position={[-0.98, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.46, 0.035, 8, 40]} />
          <meshStandardMaterial color={seamColor} {...materialProps} />
        </mesh>

        {/* Flange frontal escalonada */}
        <mesh position={[0, 0, 0.72]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.72, 0.72, 0.14, 48]} />
          <meshStandardMaterial color={ribColor} {...materialProps} />
        </mesh>
        <mesh position={[0, 0, 0.83]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.61, 0.66, 0.18, 48]} />
          <meshStandardMaterial color={gearboxCast} {...materialProps} />
        </mesh>
        <mesh position={[0, 0, 0.94]}>
          <torusGeometry args={[0.56, 0.032, 8, 48]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={digital ? 0.48 : 0.08} {...materialProps} />
        </mesh>

        {/* Fixações da flange */}
        {flangeAngles.map((angle, index) => (
          <mesh
            key={index}
            position={[Math.cos(angle) * 0.52, Math.sin(angle) * 0.52, 0.985]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.048, 0.048, 0.075, 16]} />
            <meshStandardMaterial color={steelDark} metalness={0.76} roughness={0.28} wireframe={digital} />
          </mesh>
        ))}

        {/* Cubo e eixo de saída — conjunto independente para rotação em operação */}
        <group ref={outputShaft}>
          <mesh position={[0, 0, 1.03]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.27, 0.3, 0.27, 40]} />
            <meshStandardMaterial color={steelDark} metalness={0.72} roughness={0.27} wireframe={digital} />
          </mesh>
          <mesh position={[0, 0, 1.34]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.17, 0.56, 32]} />
            <meshStandardMaterial color={steel} metalness={0.88} roughness={0.2} wireframe={digital} transparent={digital} opacity={digital ? 0.72 : 1} />
          </mesh>
          <RoundedBox position={[0, 0.165, 1.4]} args={[0.055, 0.042, 0.38]} radius={0.01} smoothness={2}>
            <meshStandardMaterial color={steelDark} metalness={0.8} roughness={0.23} wireframe={digital} />
          </RoundedBox>
          <mesh position={[0, 0, 1.63]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.115, 0.14, 0.04, 32]} />
            <meshStandardMaterial color={steel} metalness={0.9} roughness={0.18} wireframe={digital} />
          </mesh>
        </group>

        {/* Tampa de inspeção e respiro */}
        <RoundedBox position={[0.12, 0.82, -0.04]} args={[0.72, 0.085, 0.58]} radius={0.03} smoothness={3}>
          <meshStandardMaterial color={seamColor} {...materialProps} />
        </RoundedBox>
        {inspectionBolts.map(([x, z], index) => (
          <mesh key={index} position={[0.12 + x, 0.875, -0.04 + z]}>
            <cylinderGeometry args={[0.024, 0.024, 0.035, 14]} />
            <meshStandardMaterial color={steel} metalness={0.82} roughness={0.24} wireframe={digital} />
          </mesh>
        ))}
        <mesh position={[-0.42, 0.88, 0.22]}>
          <cylinderGeometry args={[0.075, 0.09, 0.16, 20]} />
          <meshStandardMaterial color={steelDark} metalness={0.65} roughness={0.34} wireframe={digital} />
        </mesh>
        <mesh position={[-0.42, 1.0, 0.22]}>
          <cylinderGeometry args={[0.105, 0.075, 0.08, 20]} />
          <meshStandardMaterial color={steelDark} metalness={0.68} roughness={0.3} wireframe={digital} />
        </mesh>

        {/* Base do redutor */}
        <RoundedBox position={[0, -0.91, 0]} args={[1.66, 0.2, 1.44]} radius={0.055} smoothness={3} castShadow>
          <meshStandardMaterial color={ribColor} {...materialProps} />
        </RoundedBox>
        {[-0.56, 0.56].flatMap((x) =>
          [-0.48, 0.48].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, -1.035, z]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.07, 0.07, 0.08, 18]} />
              <meshStandardMaterial color={steelDark} metalness={0.76} roughness={0.28} wireframe={digital} />
            </mesh>
          )),
        )}
      </group>

      {/* Trilhos de apoio integram motor e redutor como um conjunto industrial */}
      {[-0.55, 0.55].map((z) => (
        <RoundedBox key={`rail-${z}`} position={[0.08, -1.08, z]} args={[4.05, 0.14, 0.18]} radius={0.035} smoothness={3} castShadow>
          <meshStandardMaterial color={ribColor} {...materialProps} />
        </RoundedBox>
      ))}
    </group>
  );
}
