"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MotorTwinGlyph } from "@/components/digital-twin/MotorTwinGlyph";
import {
  Activity,
  ArrowRight,
  Bell,
  Building2,
  ChartNoAxesCombined,
  ChevronDown,
  Cpu,
  Gauge,
  LayoutDashboard,
  Minus,
  MousePointerClick,
  Orbit,
  PanelLeftClose,
  Play,
  Plus,
  RotateCcw,
  Shield,
  Sparkles,
  Sun,
  Thermometer,
  TriangleAlert,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";

const simulationNav: Array<
  | { type: "link"; label: string; icon: LucideIcon; expandable?: boolean; active?: boolean; multiline?: boolean }
  | { type: "divider" }
> = [
  { type: "link", label: "Dashboard", icon: LayoutDashboard },
  { type: "link", label: "Monitoramento", icon: Activity },
  { type: "link", label: "Alertas", icon: TriangleAlert },
  { type: "link", label: "Simulação", icon: ChartNoAxesCombined, active: true },
  { type: "divider" },
  { type: "link", label: "Cadastros", icon: Building2, expandable: true },
  { type: "divider" },
  { type: "link", label: "Gestão Administrativa", icon: Shield, multiline: true },
];

const currentReadings = [
  { label: "ROTAÇÃO", value: "1740", unit: "rpm", icon: Gauge },
  { label: "CARGA", value: "72", unit: "%", icon: Cpu },
  { label: "CORRENTE ELÉTRICA", value: "12.8", unit: "A", icon: Zap },
  { label: "TEMPERATURA", value: "61.2", unit: "°C", icon: Thermometer },
];

type SimulationResult = {
  rotation: number;
  current: number;
  temperature: number;
};

function calculateResult(rotation: number, load: number): SimulationResult {
  const loadDelta = load - 72;
  return {
    rotation,
    current: 12.8 + loadDelta * 0.108,
    temperature: 61.2 + loadDelta * 0.354,
  };
}

export function SimulationSection() {
  const shellRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [rotation, setRotation] = useState(1900);
  const [load, setLoad] = useState(85);
  const [running, setRunning] = useState(false);
  const [dirty, setDirty] = useState(true);
  const [result, setResult] = useState<SimulationResult>(() => calculateResult(1850, 85));

  useEffect(() => {
    const element = shellRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.16 },
    );
    observer.observe(element);
    const anchorTimer = window.location.hash === "#simulacao"
      ? window.setTimeout(() => element.scrollIntoView({ block: "start" }), 120)
      : null;
    return () => {
      observer.disconnect();
      if (anchorTimer) window.clearTimeout(anchorTimer);
    };
  }, []);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  function changeRotation(delta: number) {
    setRotation((value) => Math.min(2000, Math.max(600, value + delta)));
    setDirty(true);
  }

  function changeLoad(delta: number) {
    setLoad((value) => Math.min(100, Math.max(0, value + delta)));
    setDirty(true);
  }

  function runScenario() {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setRunning(true);
    timerRef.current = window.setTimeout(() => {
      setResult(calculateResult(rotation, load));
      setDirty(false);
      setRunning(false);
    }, 520);
  }

  const resultRows = [
    {
      label: "CORRENTE ELÉTRICA",
      value: result.current.toFixed(1),
      unit: "A",
      delta: `${result.current - 12.8 >= 0 ? "+" : ""}${(result.current - 12.8).toFixed(1)} A`,
      icon: Zap,
    },
    {
      label: "TEMPERATURA",
      value: result.temperature.toFixed(1),
      unit: "°C",
      delta: `${result.temperature - 61.2 >= 0 ? "+" : ""}${(result.temperature - 61.2).toFixed(1)} °C`,
      icon: Thermometer,
    },
    {
      label: "ROTAÇÃO",
      value: result.rotation.toString(),
      unit: "rpm",
      delta: `${result.rotation - 1740 >= 0 ? "+" : ""}${result.rotation - 1740} rpm`,
      icon: Gauge,
    },
  ];

  return (
    <section className="chapter-light" id="simulacao">
      <div className="chapter-intro">
        <p className="chapter-eyebrow"><span /> SIMULAÇÃO</p>
        <h2>E se você pudesse testar <em>antes de agir?</em></h2>
        <p>Com o Digital Twin, você não apenas observa. Teste condições e avalie possíveis impactos antes de alterar o ativo real.</p>
      </div>

      <p className="sim-test-hint">
        <MousePointerClick aria-hidden="true" />
        Clique nos controles para testar
      </p>

      <div className={`console-shell sim-flow${visible ? " is-visible" : ""}`} ref={shellRef}>
        <div className="console-layout">
          <aside className="console-sidebar">
            <div className="console-brand">
              <span className="console-brand__mark"><Image src="/assets/predictdt-symbol.png" alt="" width={38} height={38} /></span>
              <strong>Predict<span>DT</span></strong>
            </div>
            <nav aria-label="Navegação demonstrativa da plataforma">
              {simulationNav.map((item, index) => (
                item.type === "divider" ? (
                  <span className="console-nav-divider" key={`divider-${index}`} />
                ) : (
                  <div className={`${item.active ? "is-active" : ""}${item.multiline ? " console-nav-item--multiline" : ""}`} key={item.label}>
                    <item.icon aria-hidden="true" />
                    <span>{item.multiline ? <>Gestão<br />Administrativa</> : item.label}</span>
                    {item.expandable && <ChevronDown className="console-nav-chevron" aria-hidden="true" />}
                  </div>
                )
              ))}
            </nav>
            <div className="console-collapse"><PanelLeftClose aria-hidden="true" /><span>Recolher</span></div>
          </aside>

          <div className="console-workspace">
            <header className="console-topbar">
              <div className="console-client">
                <span className="console-client__mark"><Orbit aria-hidden="true" /></span>
                <span><small>CLIENTE</small><strong>Sua empresa</strong></span>
              </div>
              <div className="console-topbar__actions">
                <span className="console-icon-button"><Sun aria-hidden="true" /></span>
                <span className="console-icon-button"><Bell aria-hidden="true" /></span>
                <span className="console-topbar__divider" />
                <span className="console-user__avatar"><UserRound aria-hidden="true" /></span>
                <span className="console-user"><strong>Operador Industrial</strong><small>Sessão local</small></span>
              </div>
            </header>

            <div className="sim-flow__workspace">
              <header className="sim-flow__heading">
                <span><h3>Simulação preditiva</h3><p>Fluxo de decisão operacional</p></span>
                <span className="sim-flow__concept"><Sparkles aria-hidden="true" /> MÓDULO CONCEITUAL</span>
              </header>

              <div className="sim-flow__steps">
                <section className="sim-flow__step sim-flow__step--current">
                  <header><b>1</b><span><strong>ESTADO ATUAL</strong><small>Condições medidas</small></span></header>
                  <div className="sim-flow__readings">
                    {currentReadings.map(({ label, value, unit, icon: Icon }) => (
                      <div className="sim-flow__reading" key={label}>
                        <Icon aria-hidden="true" />
                        <span><small>{label}</small><strong>{value} <b>{unit}</b></strong></span>
                      </div>
                    ))}
                  </div>
                </section>

                <ArrowRight className="sim-flow__arrow" aria-hidden="true" />

                <section className="sim-flow__step sim-flow__step--scenario">
                  <header><b>2</b><span><strong>AJUSTAR CENÁRIO</strong><small>Defina as novas condições</small></span></header>
                  <div className={`sim-flow__twin${running ? " is-running" : ""}`}>
                    <span>DIGITAL TWIN / MTR-04</span>
                    <MotorTwinGlyph mode="overlay" active={!dirty} />
                  </div>

                  <div className="sim-flow__inputs">
                    <div className="sim-flow__input">
                      <small>ROTAÇÃO ALVO</small>
                      <span>
                        <button type="button" onClick={() => changeRotation(-50)} aria-label="Diminuir rotação"><Minus aria-hidden="true" /></button>
                        <strong>{rotation} <b>rpm</b></strong>
                        <button type="button" onClick={() => changeRotation(50)} aria-label="Aumentar rotação"><Plus aria-hidden="true" /></button>
                      </span>
                    </div>
                    <div className="sim-flow__input">
                      <small>CARGA PROJETADA</small>
                      <span>
                        <button type="button" onClick={() => changeLoad(-5)} aria-label="Diminuir carga"><Minus aria-hidden="true" /></button>
                        <strong>{load} <b>%</b></strong>
                        <button type="button" onClick={() => changeLoad(5)} aria-label="Aumentar carga"><Plus aria-hidden="true" /></button>
                      </span>
                    </div>
                  </div>

                  <p className="sim-flow__ambient"><Thermometer aria-hidden="true" /> Temperatura ambiente: <b>27 °C</b></p>
                  <button className="sim-flow__run" type="button" onClick={runScenario} disabled={running}>
                    {dirty ? <Play aria-hidden="true" /> : <RotateCcw aria-hidden="true" />}
                    {running ? "PROCESSANDO..." : dirty ? "EXECUTAR SIMULAÇÃO" : "REPETIR SIMULAÇÃO"}
                  </button>
                </section>

                <ArrowRight className="sim-flow__arrow" aria-hidden="true" />

                <section className={`sim-flow__step sim-flow__step--result${dirty ? " is-outdated" : ""}`} aria-live="polite">
                  <header><b>3</b><span><strong>RESULTADO</strong><small>{dirty ? "Aguardando nova simulação" : "Projeção calculada"}</small></span></header>
                  <div className="sim-flow__results">
                    {resultRows.map(({ label, value, unit, delta, icon: Icon }) => (
                      <div className="sim-flow__result" key={label}>
                        <Icon aria-hidden="true" />
                        <span><small>{label}</small><strong>{value} <b>{unit}</b></strong></span>
                        <em>{delta}</em>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className={`sim-flow__decision${dirty ? " is-pending" : ""}`}>
                <TriangleAlert aria-hidden="true" />
                <span>
                  <strong>{dirty ? "Cenário alterado — execute novamente" : "Operação permitida com atenção"}</strong>
                  <small>{dirty
                    ? "Os resultados exibidos ainda correspondem à configuração anterior."
                    : "Os parâmetros projetados permanecem dentro da faixa operacional recomendada."}</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
