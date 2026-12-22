"use client";

import { m, useScroll } from "framer-motion";
import { useRef } from "react";

/** A vertical line that draws itself as its container is scrolled through. */
export default function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <div ref={ref} aria-hidden className="absolute inset-y-2 left-0 w-0.5 bg-line">
      <m.div
        style={{ scaleY: scrollYProgress }}
        className="h-full w-full origin-top bg-gradient-to-b from-visual to-audio"
      />
    </div>
  );
}
