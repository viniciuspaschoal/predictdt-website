"use client";

import { useEffect, useState } from "react";

export function useWebGLAvailable() {
  const [available, setAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") || canvas.getContext("webgl");
    const update = window.setTimeout(() => setAvailable(Boolean(context)), 0);
    const extension = context?.getExtension("WEBGL_lose_context") as { loseContext?: () => void } | null;
    extension?.loseContext?.();
    return () => window.clearTimeout(update);
  }, []);
  return available;
}
