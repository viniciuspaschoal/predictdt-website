"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useNearViewport } from "@/components/three/useNearViewport";
import { useWebGLAvailable } from "@/components/three/useWebGLAvailable";

const DigitalTwinScene = dynamic(() => import("./DigitalTwinScene").then((module) => module.DigitalTwinScene), { ssr: false });

export function DigitalTwinIntro() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const conclusion = useRef<HTMLDivElement>(null);
  const showScene = useNearViewport(stage, "10% 0px");
  const webgl = useWebGLAvailable();
  const [visible, setVisible] = useState(false);
  const [contextVisible, setContextVisible] = useState(false);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.04 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!conclusion.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setContextVisible(true);
    }, { threshold: 0.18 });
    observer.observe(conclusion.current);
    return () => observer.disconnect();
  }, []);

  return <section ref={section} className={`twin-intro twin-bridge${visible ? " is-visible" : ""}`} id="digital-twin">
    <div className="twin-bridge__header">
      <div className="twin-copy">
        <p className="eyebrow"><span /> Digital Twin / representação viva</p>
        <h2>O físico encontra <em>o digital.</em></h2>
        <p>O PredictDT conecta a máquina a uma representação digital dinâmica, transformando sinais e leituras em contexto operacional.</p>
      </div>
    </div>

    <div className="twin-comparison">
      <div className="twin-stage" ref={stage} aria-label="Uma única máquina industrial com sua camada operacional digital sobreposta">
        {showScene && webgl && <DigitalTwinScene />}
        {webgl === false && <div className="twin-static-fallback twin-static-fallback--integrated" aria-hidden="true"><div className="motor-fallback"><i /><b /><span /><span /><span /><span /><em /></div></div>}
        <div className="twin-stage__identity"><small>ATIVO MONITORADO</small><strong>MTR-04 / MOTOR PRINCIPAL</strong><span><i /> MESMA MÁQUINA / CAMADA DIGITAL ATIVA</span></div>
        <div className="twin-reading twin-reading--current"><small>ALIMENTAÇÃO / CORRENTE</small><strong>12.8 <em>A</em></strong></div>
        <div className="twin-reading twin-reading--temperature"><small>CARCAÇA / TEMPERATURA</small><strong>61.2 <em>°C</em></strong></div>
        <div className="twin-reading twin-reading--rotation"><small>EIXO / ROTAÇÃO</small><strong>1740 <em>rpm</em></strong></div>
      </div>
      <div className="twin-scene-note">
        <small>MESMA GEOMETRIA / MESMOS PONTOS DE MEDIÇÃO</small>
        <p>O ativo não é substituído por outro modelo. Ele recebe uma camada digital que organiza suas leituras, estado e comportamento.</p>
      </div>
    </div>

    <div ref={conclusion} className={`twin-conclusion${contextVisible ? " is-context-visible" : ""}`}>
      <div className="twin-context-demo">
        <header className="twin-context-demo__header">
          <p>Digital Twin / contexto operacional</p>
          <h3>Mais do que visualizar o ativo, <em>você passa a entender como ele se comporta.</em></h3>
        </header>

        <div className="twin-transition-close">
          <p>Para isso acontecer, primeiro precisamos ler o ativo.</p>
          <strong>Tudo começa com <em>a aquisição.</em></strong>
        </div>
      </div>
    </div>
  </section>;
}
