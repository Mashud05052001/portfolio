"use client";

import { prefersReducedMotion } from "@/src/lib/motion";
import { useEffect, useState } from "react";

const TYPE_MS = 75;
const DELETE_MS = 38;
const READ_MS = 2200;

/** Types the phrases one after another. */
export default function TypedPhrase({ phrases }: { phrases: string[] }) {
  const [text, setText] = useState(phrases[0] ?? "");

  useEffect(() => {
    if (phrases.length < 2 || prefersReducedMotion()) return;

    let index = 0;
    let length = phrases[0].length;
    let isDeleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      let wait = isDeleting ? DELETE_MS : TYPE_MS;
      length += isDeleting ? -1 : 1;
      if (length <= 0) {
        isDeleting = false;
        index = (index + 1) % phrases.length;
      }
      setText(phrases[index].slice(0, Math.max(length, 0)));
      if (!isDeleting && length >= phrases[index].length) {
        isDeleting = true;
        wait = READ_MS;
      }
      timer = setTimeout(step, wait);
    };
    timer = setTimeout(step, READ_MS);

    return () => clearTimeout(timer);
  }, [phrases]);

  return (
    <>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden className="grid text-accent">
        <span className="col-start-1 row-start-1">
          {text}
          <span className="caret" />
        </span>
        {/* Keeps the place of the longest phrase, so nothing below jumps. */}
        {phrases.map((phrase) => (
          <span key={phrase} className="invisible col-start-1 row-start-1">
            {phrase}
          </span>
        ))}
      </span>
    </>
  );
}
