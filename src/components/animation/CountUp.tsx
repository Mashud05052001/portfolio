"use client";

import { prefersReducedMotion } from "@/src/lib/motion";
import { useEffect, useRef } from "react";

const DURATION_MS = 2200;

/** Counts up to the number in "99.62%" or "48th" when it comes into view. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [, before, number, after] = value.match(
    /^(\D*)(\d+(?:\.\d+)?)(.*)$/,
  ) ?? ["", value, "", ""];

  useEffect(() => {
    const element = ref.current;
    if (!element || !number || prefersReducedMotion()) return;

    const decimals = number.split(".")[1]?.length ?? 0;
    let frame = 0;

    const start = (startTime: number) => {
      const count = (time: number) => {
        const progress = Math.min(
          Math.max(time - startTime, 0) / DURATION_MS,
          1,
        );
        const eased = progress === 1 ? 1 : 1 - 2 ** (-10 * progress);
        element.textContent = (Number(number) * eased).toFixed(decimals);
        if (progress < 1) frame = requestAnimationFrame(count);
        else element.textContent = number;
      };
      count(startTime);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) start(performance.now());
      else element.textContent = number;
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = number;
    };
  }, [number]);

  return (
    <span className="tabular-nums">
      {before}
      <span ref={ref}>{number}</span>
      {after && <span className="text-[0.5em] tracking-tight">{after}</span>}
    </span>
  );
}
