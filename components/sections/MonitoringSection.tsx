"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Activity,
  Bell,
  Cpu,
  Factory,
  Gauge,
  LayoutDashboard,
  Network,
  Orbit,
  PanelLeftClose,
  Plus,
  RadioTower,
  RefreshCw,
  Sun,
  TriangleAlert,
  Upload,
  UserRound,
} from "lucide-react";
import { MonitoringMotorPreview } from "@/components/sections/MonitoringMotorPreview";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Equipamentos", icon: Cpu },
  { label: "Sensores", icon: Gauge },
  { label: "Tópicos MQTT", icon: RadioTower },
  { label: "Monitoramento", icon: Activity },
  { label: "Alertas", icon: TriangleAlert },
];

const kpis = [
  { label: "EQUIPAMENTOS", value: "5", detail: "3 ativos", icon: Factory, tone: "teal" },
  { label: "EQUIP. ATIVOS", value: "3", detail: "", icon: Cpu, tone: "green" },
  { label: "SENSORES ATIVOS", value: "10", detail: "", icon: RadioTower, tone: "blue" },
  { label: "ALERTAS CRÍTICOS", value: "2", detail: "2 alertas", icon: TriangleAlert, tone: "amber" },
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
              {navItems.map(({ label, icon: Icon }, index) => (
                <div className={index === 0 ? "is-active" : ""} key={label}>
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </div>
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
                <span className="console-connections">
                  <Activity aria-hidden="true" />
                  CONEXÕES
                </span>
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
                  <h3>Dashboard</h3>
                  <p>Visão geral do sistema de monitoramento preditivo</p>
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
                    <span>0 msgs <span className="console-reading-add"><Plus aria-hidden="true" /></span></span>
                  </div>
                  <div className="console-add-reading">
                    <Plus aria-hidden="true" />
                    <span>ADICIONAR LEITURA</span>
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
