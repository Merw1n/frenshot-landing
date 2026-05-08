"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export function useInViewport<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  const observerOptions = useMemo(
    () => ({ rootMargin: "100px", threshold: 0.01, ...options }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only IntersectionObserver-relevant fields should re-subscribe
    [options?.root, options?.rootMargin, options?.threshold],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) setVisible(true);
    }, observerOptions);
    obs.observe(el);
    return () => obs.disconnect();
  }, [observerOptions]);

  return { ref, visible };
}
