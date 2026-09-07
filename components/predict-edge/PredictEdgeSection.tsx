"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import { EdgeOverlay } from "./EdgeOverlay";
import { useNearViewport } from "@/components/three/useNearViewport";
import { useWebGLAvailable } from "@/components/three/useWebGLAvailable";

const PredictEdgeScene = dynamic(
  () => import("./PredictEdgeScene").then((module) => module.PredictEdgeScene),
  { ssr: false },
);

export function PredictEdgeSection() {
  const section = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [uiProgress, setUiProgress] = useState(0);
  // Keep the first client render identical to the server render. The real
  // preference is applied immediately after hydration.
  const [reducedMotion, setReducedMotion] = useState(false);
  const showScene = useNearViewport(section, "90% 0px");
  const webgl = useWebGLAvailable();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => media.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (window.location.hash !== "#edge") return;
    const frame = window.requestAnimationFrame(() => section.current?.scrollIntoView({ block: "start" }));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!section.current || reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: section.current,
      // A narrativa só começa quando a seção realmente ocupa a tela.
      // Assim o primeiro quadro não é consumido enquanto ainda está entrando no viewport.
      start: "top top",
      end: "bottom bottom",
      scrub: 0.45,
      invalidateOnRefresh: true,
      onUpdate: (self) => { progress.current = self.progress; setUiProgress(self.progress); },
    });
    return () => trigger.kill();
  }, [reducedMotion]);

  const shownProgress = reducedMotion ? 0.12 : uiProgress;
  const entryOpacity = 1;
  const entryScale = reducedMotion ? 1 : 0.56 + Math.min(1, Math.max(0, (uiProgress - 0.018) / 0.187)) * 0.44;
  return <section className="edge-scroll" id="edge" ref={section}>
    <div className="edge-sticky">
      <div className="edge-stage" style={{ opacity: entryOpacity }} aria-label="Representação tridimensional da Predict Edge em vista explodida">
        {showScene && webgl && <PredictEdgeScene progress={progress} reducedMotion={reducedMotion} />}
        {webgl === false && <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="edge-static-fallback" style={{ transform: `scale(${entryScale})` }} src="/assets/predict-edge-closed-fallback.png" width="1100" height="700" alt="Predict Edge fechada em perspectiva" />
        </>}
      </div>
      <EdgeOverlay progress={shownProgress} reducedMotion={reducedMotion} />
      <div className="section-code" aria-hidden="true">PDT / EDGE / 001</div>
    </div>
  </section>;
}
