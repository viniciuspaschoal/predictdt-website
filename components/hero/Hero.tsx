"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useNearViewport } from "@/components/three/useNearViewport";
import { useWebGLAvailable } from "@/components/three/useWebGLAvailable";
import { contactEmail } from "@/lib/contact";

const HeroScene = dynamic(() => import("./HeroScene").then((module) => module.HeroScene), { ssr: false });

export function Hero() {
  const object = useRef<HTMLDivElement>(null);
  const showScene = useNearViewport(object);
  const webgl = useWebGLAvailable();
  const [telemetry, setTelemetry] = useState({ rpm: 1740, current: 12.8, temperature: 61.2 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setTelemetry((previous) => ({
        rpm: Math.min(1744, Math.max(1736, previous.rpm + Math.round((Math.random() - 0.5) * 4))),
        current: Math.min(13.1, Math.max(12.5, previous.current + (Math.random() - 0.5) * 0.18)),
        temperature: Math.min(61.6, Math.max(61.0, previous.temperature + (Math.random() - 0.46) * 0.08)),
      }));
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <section className="hero" id="inicio">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow"><span /> PredictDT / Inteligência industrial</p>
        <h1>
          <span><span>Do equipamento</span> <span>físico à</span></span>
          <em><span>inteligência</span> <span>digital.</span></em>
        </h1>
        <p className="hero-lead">Aquisição, monitoramento e entendimento do comportamento dos ativos industriais.</p>
        <div className="hero-actions">
          <a className="hero-primary" href={`mailto:${contactEmail}`}>Solicitar demonstração</a>
          <a className="text-link" href="#edge">Explorar a Predict Edge <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-assets">MOTORES · BOMBAS · REDUTORES · COMPRESSORES · LINHAS INDUSTRIAIS</p>
      </div>
      <div className="hero-object" ref={object}>
        {showScene && webgl && <HeroScene />}
        {webgl === false && <div className="motor-fallback" aria-hidden="true"><i /><b /><span /><span /><span /><span /><em /></div>}
        <div className="hero-object-id">
          <small>ATIVO <em>/ MTR-04</em></small>
          <strong>MOTOR PRINCIPAL</strong>
          <b><i /> EM OPERAÇÃO</b>
        </div>
        <div className="hero-object-data" aria-label="Telemetria atual do motor">
          <span><small>ROTAÇÃO</small><strong>{telemetry.rpm} <b>rpm</b></strong></span>
          <span><small>CORRENTE</small><strong>{telemetry.current.toFixed(1)} <b>A</b></strong></span>
          <span><small>TEMPERATURA</small><strong>{telemetry.temperature.toFixed(1)} <b>°C</b></strong></span>
        </div>
      </div>
      <div className="hero-index" aria-hidden="true"><span>01 / PRODUTO</span><i /></div>
    </section>
  );
}
