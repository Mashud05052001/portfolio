"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const INTERVAL_MS = 2600;

export default function RotatingPhrase({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = setInterval(
      () => setIndex((current) => (current + 1) % phrases.length),
      INTERVAL_MS
    );
    return () => clearInterval(timer);
  }, [phrases.length, prefersReducedMotion]);

  return (
    <>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span
        aria-hidden
        className="-mb-[0.2em] inline-grid overflow-hidden pb-[0.2em]"
      >
        <AnimatePresence initial={false}>
          <m.span
            key={index}
            className="col-start-1 row-start-1 whitespace-nowrap text-visual"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "-110%" }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
          >
            {phrases[index]}
          </m.span>
        </AnimatePresence>
      </span>
    </>
  );
}
