"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/** Counts up to the number inside `value`, keeping any text around it ("99.62%", "48th"). */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    const match = value.match(/\d+(\.\d+)?/);
    if (!element || !match || !isInView || prefersReducedMotion) return;

    const decimals = match[1] ? match[1].length - 1 : 0;
    const controls = animate(0, Number(match[0]), {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (current) => {
        element.textContent = value.replace(
          match[0],
          current.toFixed(decimals)
        );
      },
    });

    return () => {
      controls.stop();
      element.textContent = value;
    };
  }, [isInView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
}
