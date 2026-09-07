type Mode = "physical" | "overlay" | "digital";

/**
 * Representação 2D compacta do MESMO ativo (MTR-04: motor + acoplamento +
 * redutor) usado no IndustrialMotor 3D do Digital Twin/Hero — para reuso
 * em painéis menores (Monitoramento, Simulação) sem o custo de um canvas
 * WebGL extra. Mantém a mesma silhueta (cilindro com aletas + acoplamento +
 * redutor com flange e eixo) para que o visitante reconheça o mesmo motor.
 *
 * mode="physical" — sólido, para leitura imediata do ativo real.
 * mode="digital"  — apenas contorno/wireframe teal, para viver dentro de UI.
 * mode="overlay"  — sólido + camada digital tracejada por cima (usado na
 *                    Simulação, ecoando o conceito do Digital Twin).
 */
export function MotorTwinGlyph({ mode = "physical", active = false, className }: { mode?: Mode; active?: boolean; className?: string }) {
  const solid = mode === "physical" || mode === "overlay";
  const showOverlay = mode === "overlay";
  const primaryStyle = mode === "digital" ? { color: "var(--brand-teal, #1aa69f)" } : undefined;
  return (
    <svg viewBox="0 0 220 110" className={className} role="img" aria-label="Digital Twin do MTR-04 — motor, acoplamento e redutor">
      <g style={primaryStyle}>
      {/* base / trilho */}
      <rect x="18" y="88" width="184" height="7" rx="2" fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" opacity={solid ? 0.5 : 0.7} />

      {/* motor: corpo cilíndrico com aletas */}
      <g opacity={solid ? 1 : 0.85}>
        <rect x="24" y="46" width="66" height="42" rx="10" fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" opacity={solid ? 0.92 : 1} />
        {[54, 62, 70, 78].map((x) => (
          <line key={x} x1={x} y1="47" x2={x} y2="87" stroke={solid ? "#0000002e" : "currentColor"} strokeWidth="1" opacity={solid ? 1 : 0.35} />
        ))}
        {/* caixa de ligação */}
        <rect x="44" y="30" width="22" height="17" rx="3" fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" opacity={solid ? 0.92 : 1} />
      </g>

      {/* acoplamento */}
      <rect x="90" y="58" width="14" height="18" rx="2" fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" opacity={solid ? 0.75 : 1} />

      {/* redutor: carcaça + flange + eixo de saída */}
      <g opacity={solid ? 1 : 0.85}>
        <rect x="104" y="42" width="52" height="46" rx="9" fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" opacity={solid ? 0.9 : 1} />
        <circle cx="156" cy="65" r="19" fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" opacity={solid ? 0.55 : 1} />
        <circle cx="156" cy="65" r="6" fill="none" stroke="currentColor" strokeWidth="1.4" opacity={solid ? 0.9 : 1} />
        <rect x="175" y="61" width="16" height="8" rx="2" fill={solid ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4" opacity={solid ? 0.85 : 1} />
      </g>
      </g>

      {/* camada digital sincronizada — contorno tracejado + pontos de medição */}
      {showOverlay && (
        <g className="motor-twin-overlay" style={{ color: "var(--brand-teal, #1aa69f)" }} opacity={active ? 1 : 0.65}>
          <rect x="21" y="43" width="72" height="48" rx="12" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
          <rect x="101" y="39" width="58" height="52" rx="11" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
          <circle cx="156" cy="65" r="23" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="55" cy="30" r="2.4" fill="currentColor" />
          <circle cx="30" cy="67" r="2.4" fill="currentColor" />
          <circle cx="156" cy="65" r="2.4" fill="currentColor" />
        </g>
      )}
    </svg>
  );
}
