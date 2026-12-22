"use client";

import { m } from "framer-motion";
import { ReactNode } from "react";

type TProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/** Slides its content up the first time it scrolls into view. */
export default function Reveal({ children, className, delay = 0 }: TProps) {
  return (
    <m.div
      data-reveal
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className={className}
    >
      {children}
    </m.div>
  );
}
