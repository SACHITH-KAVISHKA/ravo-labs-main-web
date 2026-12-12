import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Counts from 0 to `target` once, the first time the element enters the viewport.
 * Shows the final value straight away under reduced motion or without IntersectionObserver.
 */
export function useCountUp<T extends HTMLElement = HTMLSpanElement>(target: number, durationMs = 1100) {
  const ref = useRef<T | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState<number>(prefersReducedMotion ? target : 0);

  useEffect(() => {
    const node = ref.current;
    if (prefersReducedMotion || !node || !('IntersectionObserver' in window)) {
      setValue(target);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - t, 4);
          setValue(Math.round(eased * target));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, durationMs, prefersReducedMotion]);

  return { ref, value };
}
