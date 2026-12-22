"use client";

import { m, MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type TWordProps = {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
};

function Word({ children, progress, range }: TWordProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <m.span style={{ opacity }} className="motion-reduce:!opacity-100">
      {children}{" "}
    </m.span>
  );
}

/** Text that lights up word by word as it is scrolled through. */
export default function ScrollFillText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 50%"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <Word
          key={index}
          progress={scrollYProgress}
          range={[index / words.length, (index + 1) / words.length]}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}
