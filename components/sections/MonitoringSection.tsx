"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Activity,
  Bell,
  Building2,
  ChartNoAxesCombined,
  ChevronDown,
  Cpu,
  Factory,
  GripVertical,
  LayoutDashboard,
  Network,
  Orbit,
  PanelLeftClose,
  RadioTower,
  RefreshCw,
  Shield,
  Sun,
  Thermometer,
  TriangleAlert,
  Trash2,
  Upload,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { MonitoringMotorPreview } from "@/components/sections/MonitoringMotorPreview";

const navItems: Array<
  | { type: "link"; label: string; icon: LucideIcon; expandable?: boolean; active?: boolean; multiline?: boolean }
  | { type: "divider" }
> = [
  { type: "link", label: "Dashboard", icon: LayoutDashboard },
  { type: "link", label: "Monitoramento", icon: Activity, active: true },
  { type: "link", label: "Alertas", icon: TriangleAlert },
  { type: "link", label: "Simulação", icon: ChartNoAxesCombined },
  { type: "divider" },
  { type: "link", label: "Cadastros", icon: Building2, expandable: true },
  { type: "divider" },
  { type: "link", label: "Gestão Administrativa", icon: Shield, multiline: true },
];

const kpis = [
  { label: "EQUIPAMENTOS", value: "2", detail: "2 ativos", icon: Factory, tone: "teal" },
  { label: "EQUIP. ATIVOS", value: "2", detail: "", icon: Cpu, tone: "green" },
  { label: "SENSORES ATIVOS", value: "7", detail: "", icon: RadioTower, tone: "blue" },
  { label: "ALERTAS CRÍTICOS", value: "0", detail: "Sem alertas", icon: TriangleAlert, tone: "amber" },
];

const readings = [
  { label: "ROTAÇÃO - BOMBA 01", value: "1.740", unit: "RPM", icon: RadioTower, tone: "teal" },
  { label: "CORRENTE ELÉTRICA - BOMBA 01", value: "12.8", unit: "A", icon: Zap, tone: "amber" },
  { label: "TEMPERATURA - BOMBA 01", value: "61.2", unit: "°C", icon: Thermometer, tone: "gold" },
];

export function MonitoringSection() {
  const shellRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.16 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="chapter-light" id="plataforma">
      <div className="chapter-intro">
        <p className="chapter-eyebrow"><span /> PLATAFORMA / MONITORAMENTO</p>
        <h2>Tudo o que acontece com o ativo, <em>em um só lugar.</em></h2>
        <p>Os dados adquiridos no campo chegam ao PredictDT organizados em tempo real, histórico e contexto operacional.</p>
      </div>

      <div className={`console-shell${visible ? " is-visible" : ""}`} ref={shellRef} aria-hidden="true">
        <div className="console-layout">
          <aside className="console-sidebar">
            <div className="console-brand">
              <span className="console-brand__mark">
                <Image src="/assets/predictdt-symbol.png" alt="" width={38} height={38} />
              </span>
              <strong>Predict<span>DT</span></strong>
            </div>

            <nav>
              {navItems.map((item, index) => (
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

            <div className="console-collapse">
              <PanelLeftClose aria-hidden="true" />
              <span>Recolher</span>
            </div>
          </aside>

          <div className="console-workspace">
            <header className="console-topbar">
              <div className="console-client">
                <span className="console-client__mark"><Orbit aria-hidden="true" /></span>
                <span>
                  <small>CLIENTE</small>
                  <strong>Sua empresa</strong>
                </span>
              </div>

              <div className="console-topbar__actions">
                <span className="console-icon-button"><Sun aria-hidden="true" /></span>
                <span className="console-icon-button"><Bell aria-hidden="true" /></span>
                <span className="console-topbar__divider" />
                <span className="console-user__avatar"><UserRound aria-hidden="true" /></span>
                <span className="console-user">
                  <strong>Operador Industrial</strong>
                  <small>Sessão local</small>
                </span>
              </div>
            </header>

            <div className="console-main">
              <div className="console-heading">
                <span>
                  <h3>Monitoramento</h3>
                  <p>Acompanhe máquinas, equipamentos, sensores e alertas industriais</p>
                </span>
                <span className="console-heading__actions">
                  <span className="console-action">
                    <RefreshCw aria-hidden="true" />
                    Atualizar
                  </span>
                  <span className="console-action">
                    <Upload aria-hidden="true" />
                    Carregar modelo 3D
                  </span>
                </span>
              </div>

              <div className="console-kpis">
                {kpis.map(({ label, value, detail, icon: Icon, tone }) => (
                  <div className={`console-kpi console-kpi--${tone}`} key={label}>
                    <div className="console-kpi__head">
                      <small>{label}</small>
                      <span><Icon aria-hidden="true" /></span>
                    </div>
                    <strong>{value}</strong>
                    {detail && <p>{detail}</p>}
                  </div>
                ))}
              </div>

              <div className="console-monitor">
                <div className="console-twin">
                  <div className="console-twin__head">
                    <span>DIGITAL TWIN v1.0</span>
                    <b><i /> LIVE</b>
                  </div>
                  <div className="console-twin__preview">
                    <MonitoringMotorPreview />
                    <span className="console-twin__asset">
                      <small>ATIVO ILUSTRATIVO</small>
                      <strong>MTR-04 / MOTOR PRINCIPAL</strong>
                    </span>
                    <small className="console-twin__caption">Representação 3D demonstrativa</small>
                  </div>
                </div>

                <div className="console-readings">
                  <div className="console-readings__head">
                    <span className="is-online"><i /> CONECTADO</span>
                    <span>0 msgs</span>
                  </div>
                  <div className="console-reading-list">
                    {readings.map(({ label, value, unit, icon: Icon, tone }) => (
                      <article className={`console-reading-card console-reading-card--${tone}`} key={label}>
                        <div className="console-reading-card__title">
                          <GripVertical className="console-reading-card__grip" aria-hidden="true" />
                          <Icon aria-hidden="true" />
                          <span>{label}</span>
                          <Trash2 className="console-reading-card__delete" aria-hidden="true" />
                        </div>
                        <p><strong>{value}</strong><span>{unit}</span></p>
                      </article>
                    ))}
                  </div>
                  <div className="console-readings__watermark"><Network aria-hidden="true" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
