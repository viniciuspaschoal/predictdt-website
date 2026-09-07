"use client";

import { useEffect, useRef, useState } from "react";
import {
  BrainCircuit,
  ChevronUp,
  Clock3,
  Gauge,
  Lightbulb,
  MousePointerClick,
  ShieldAlert,
  TrendingDown,
  TrendingUp,
  TriangleAlert,
  Wrench,
  X,
} from "lucide-react";

type AlertItem = {
  id: "flow" | "current";
  severity: "CRÍTICA" | "ALTA";
  direction: "Abaixo do padrão" | "Acima do padrão";
  title: string;
  min: string;
  reading: string;
  max: string;
  average: string;
  deviation: string;
  score: string;
  timestamp: string;
  summary: string;
  analysis: string[];
  causes: string[];
  risk: string;
  recommendation: string;
};

const alerts: AlertItem[] = [
  {
    id: "flow",
    severity: "CRÍTICA",
    direction: "Abaixo do padrão",
    title: "vazão de saída",
    min: "21.61",
    reading: "15.10",
    max: "21.89",
    average: "21.75",
    deviation: "0.07",
    score: "94.05σ",
    timestamp: "26/05/2026, 22:42",
    summary: "Anomalia de vazão detectada - Severidade CRÍTICA",
    analysis: [
      "Operador, foi detectada uma anomalia de vazão CRÍTICA na saída da bombalinha01. A vazão atual de 15.1 L/min está abaixo do padrão esperado, que é de aproximadamente 21.6 a 21.9 L/min.",
      "Esta condição pode indicar uma mudança operacional, uma leitura anormal do sensor, ou pode estar relacionada a uma restrição na linha ou variação de pressão. A severidade é crítica e, se persistir, pode indicar operação severamente fora do padrão.",
      "Recomendo verificar imediatamente a bombalinha01, validar a leitura do sensor e as condições operacionais.",
    ],
    causes: [
      "Mudança operacional fora do comportamento histórico aprendido.",
      "Leitura anormal do sensor ou condição momentânea de processo.",
      "Possível alteração de regime, restrição na linha, variação de pressão ou condição operacional inesperada.",
      "Em sistemas de bombeamento, a anomalia pode estar relacionada à condição de linha, vazão, pressão ou esforço do conjunto.",
    ],
    risk: "A condição apresenta risco crítico. Se persistir, pode indicar operação severamente fora do padrão e exigir intervenção imediata.",
    recommendation: "Verifique o bombalinha01, confira a condição operacional atual, valide a leitura do sensor e acompanhe se o valor retorna ao intervalo esperado.",
  },
  {
    id: "current",
    severity: "ALTA",
    direction: "Acima do padrão",
    title: "corrente elétrica do motor",
    min: "12.59",
    reading: "50.00",
    max: "18.74",
    average: "13.08",
    deviation: "6.15",
    score: "5.99σ",
    timestamp: "12/05/2026, 00:16",
    summary: "Corrente acima do padrão - Severidade ALTA",
    analysis: [
      "A corrente elétrica do motor ultrapassou o intervalo aprendido para este regime de operação. A leitura atual indica esforço acima do comportamento histórico do ativo.",
      "Esse desvio pode estar relacionado a aumento de carga, travamento mecânico parcial, variação de alimentação ou alteração recente do processo.",
      "Recomendo confirmar a carga do equipamento e acompanhar corrente, temperatura e vibração em conjunto.",
    ],
    causes: [
      "Aumento de carga ou mudança de regime operacional.",
      "Atrito, desalinhamento ou travamento mecânico parcial.",
      "Oscilação na alimentação elétrica do motor.",
      "Leitura transitória do sensor durante uma mudança de processo.",
    ],
    risk: "A persistência da corrente elevada pode aumentar a temperatura do conjunto e acelerar o desgaste de componentes elétricos e mecânicos.",
    recommendation: "Confira a carga do motor, valide a alimentação elétrica e observe se corrente, temperatura e vibração retornam ao padrão esperado.",
  },
];

export function AlertsSection() {
  const experienceRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const [selectedId, setSelectedId] = useState<AlertItem["id"] | null>(null);
  const [causesOpen, setCausesOpen] = useState(true);
  const selected = alerts.find((alert) => alert.id === selectedId) ?? null;

  useEffect(() => {
    const element = experienceRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selected) return;
    closeButtonRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  function openAnalysis(id: AlertItem["id"]) {
    setCausesOpen(true);
    setSelectedId(id);
  }

  return (
    <section className="chapter-light" id="alertas">
      <div className="chapter-intro">
        <p className="chapter-eyebrow"><span /> ALERTAS / ANÁLISE</p>
        <h2>Não apenas detectar. <em>Entender.</em></h2>
        <p>Ao sair do comportamento aprendido, o PredictDT sinaliza o desvio e transforma o alerta em contexto para a tomada de decisão.</p>
      </div>

      <p className="alerts-test-hint">
        <MousePointerClick aria-hidden="true" />
        Clique em um card para testar
      </p>

      <div
        className={`alerts-experience${visible ? " is-visible" : ""}${selected ? " has-analysis" : ""}`}
        ref={experienceRef}
      >
        <div className="alerts-experience__header">
          <span><i /> ALERTAS EM ABERTO</span>
          <strong>2 ocorrências <b>•</b> selecione um alerta para ver a análise</strong>
        </div>

        <div className="alert-cards">
          {alerts.map((alert) => {
            const DirectionIcon = alert.direction === "Abaixo do padrão" ? TrendingDown : TrendingUp;
            const tone = alert.severity === "CRÍTICA" ? "critical" : "high";
            return (
              <button
                className={`alert-card alert-card--${tone}`}
                type="button"
                key={alert.id}
                onClick={() => openAnalysis(alert.id)}
                aria-haspopup="dialog"
              >
                <span className="alert-card__tags">
                  <span><TriangleAlert aria-hidden="true" /> {alert.severity}</span>
                  <span><DirectionIcon aria-hidden="true" /> {alert.direction}</span>
                </span>

                <strong className="alert-card__title"><Gauge aria-hidden="true" /> {alert.title}</strong>

                <span className="alert-card__metrics">
                  <span><small>MÍN</small><b>{alert.min}</b></span>
                  <span><small>LEITURA</small><b>{alert.reading}</b></span>
                  <span><small>MÁX</small><b>{alert.max}</b></span>
                </span>

                <span className="alert-card__meta">
                  <span>Score: <b>{alert.score}</b></span>
                  <span><Clock3 aria-hidden="true" /> {alert.timestamp}</span>
                </span>
                <span className="alert-card__cta">Clique para ver análise da IA →</span>
              </button>
            );
          })}
        </div>

        <div className="alerts-experience__foot">
          <span>DESVIOS PRIORIZADOS POR SEVERIDADE</span>
          <span>CONTEXTO OPERACIONAL EM TEMPO REAL</span>
        </div>

        {selected && (
          <div className="alert-analysis-layer" onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedId(null);
          }}>
            <article
              className={`alert-ai-panel alert-ai-panel--${selected.severity === "CRÍTICA" ? "critical" : "high"}`}
              id="alert-ai-analysis"
              role="dialog"
              aria-modal="true"
              aria-labelledby="alert-ai-title"
            >
              <header className="alert-ai-panel__header">
                <span>
                  <b><TriangleAlert aria-hidden="true" /> SEVERIDADE {selected.severity}</b>
                  <b>
                    {selected.direction === "Abaixo do padrão" ? (
                      <TrendingDown aria-hidden="true" />
                    ) : (
                      <TrendingUp aria-hidden="true" />
                    )}
                    {selected.direction}
                  </b>
                  <strong id="alert-ai-title">{selected.title}</strong>
                </span>
                <button ref={closeButtonRef} type="button" onClick={() => setSelectedId(null)} aria-label="Fechar análise">
                  <X aria-hidden="true" />
                </button>
              </header>

              <div className="alert-ai-panel__body">
                <div className="alert-ai-stats">
                  <span><small>LEITURA</small><strong>{selected.reading}</strong></span>
                  <span><small>MÍN. REF.</small><strong>{selected.min}</strong></span>
                  <span><small>MÁX. REF.</small><strong>{selected.max}</strong></span>
                  <span><small>MÉDIA REF.</small><strong>{selected.average}</strong></span>
                  <span><small>DESVIO Σ</small><strong>{selected.deviation}</strong></span>
                  <span><small>SCORE</small><strong>{selected.score}</strong></span>
                </div>

                <p className="alert-ai-summary">{selected.summary}</p>

                <section className="alert-ai-block alert-ai-block--analysis">
                  <h3><BrainCircuit aria-hidden="true" /> ANÁLISE DA IA</h3>
                  {selected.analysis.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  <small>Explicação gerada pela IA com base no contexto estruturado do alerta.</small>
                </section>

                <section className="alert-ai-block alert-ai-block--causes">
                  <h3><Lightbulb aria-hidden="true" /> POSSÍVEIS CAUSAS</h3>
                  <button type="button" onClick={() => setCausesOpen((current) => !current)} aria-expanded={causesOpen}>
                    <ChevronUp className={causesOpen ? "" : "is-collapsed"} aria-hidden="true" />
                    {causesOpen ? "Recolher" : "Expandir"}
                  </button>
                  {causesOpen && (
                    <ol>
                      {selected.causes.map((cause, index) => <li key={cause}><b>{index + 1}</b><span>{cause}</span></li>)}
                    </ol>
                  )}
                </section>

                <section className="alert-ai-block alert-ai-block--risk">
                  <h3><ShieldAlert aria-hidden="true" /> RISCO OPERACIONAL</h3>
                  <p>{selected.risk}</p>
                </section>

                <section className="alert-ai-block alert-ai-block--recommendation">
                  <h3><Wrench aria-hidden="true" /> RECOMENDAÇÃO INICIAL</h3>
                  <p>{selected.recommendation}</p>
                </section>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}
