const existingConnections = [
  ["MODBUS", "CLPs e inversores"],
  ["4–20 mA", "Processo analógico"],
  ["0–10 V", "Variáveis analógicas"],
  ["DIGITAL", "Estados de máquina"],
];

const telemetry = [
  ["CORRENTE", "12.8 A"],
  ["TEMPERATURA", "61.2 °C"],
  ["ROTAÇÃO", "1740 rpm"],
];

const between = (value: number, start: number, end: number) => value >= start && value < end;

export function EdgeOverlay({ progress, reducedMotion = false }: { progress: number; reducedMotion?: boolean }) {
  const intro = reducedMotion || between(progress, 0, 0.18);
  const connect = !reducedMotion && between(progress, 0.18, 0.4);
  const primaryLabels = !reducedMotion && between(progress, 0.43, 0.62);
  const data = !reducedMotion && between(progress, 0.55, 0.69);
  const measure = !reducedMotion && between(progress, 0.69, 0.79);
  const ready = !reducedMotion && between(progress, 0.9, 0.985);
  const handoff = !reducedMotion && progress >= 0.985;

  return <div className="edge-overlay" aria-live="polite">
    <div className={`edge-intro ${intro ? "is-visible" : ""}`}>
      <p className="eyebrow"><span /> Aquisição industrial / dados de campo</p><h2>Predict Edge.<br /><em>O dado começa aqui.</em></h2><p>A conexão entre o ativo físico e o PredictDT, aproveitando sinais existentes ou realizando novas medições quando necessário.</p>
    </div>
    <div className={`edge-message ${connect ? "is-visible" : ""}`}><small>01 / CONECTAR</small><h3>Conecte ao que<br />a máquina já possui.</h3></div>
    <div className={`edge-message edge-message--right ${measure ? "is-visible" : ""}`}><small>02 / MEDIR</small><h3>Se ainda não existe,<br />medimos.</h3></div>
    <div className={`edge-labels ${primaryLabels ? "is-visible" : ""}`}>
      {existingConnections.map(([title, description], index) => <div className={`edge-label edge-label--${index + 1}`} key={title}><i /><div><strong>{title}</strong><span>{description}</span></div></div>)}
    </div>
    <div className={`telemetry ${data ? "is-visible" : ""}`}>{telemetry.map(([label, value], index) => <span key={value} className={`telemetry--${index + 1}`}><small>{label}</small>{value}</span>)}</div>
    <div className={`edge-final ${ready ? "is-visible" : ""}`}><span>EDGE / READY</span><strong>O dado começa aqui.</strong></div>
    <div className={`edge-handoff ${handoff ? "is-visible" : ""}`}>
      <span><small>01</small>ATIVO FÍSICO</span><i /><b>DADOS EM TRÂNSITO</b><i /><span><small>02</small>PREDICT EDGE</span>
    </div>
    <div className="edge-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
  </div>;
}
