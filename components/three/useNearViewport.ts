"use client";

import { RefObject, useEffect, useState } from "react";

export function useNearViewport<T extends Element>(ref: RefObject<T | null>, rootMargin = "25% 0px") {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, rootMargin]);
  return near;
}
