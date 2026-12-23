import { cssVars } from "@/src/lib/motion";

type TProps = { text: string; className: "letter" | "big-letter" };

/** Splits a text into letters that move one by one. */
export default function Letters({ text, className }: TProps) {
  let index = 0;

  return text.split(/\s+/).map((word, wordIndex) => (
    <span key={wordIndex} aria-hidden>
      {wordIndex > 0 && " "}
      <span className="inline-block whitespace-nowrap">
        {Array.from(word).map((letter) => (
          <span
            key={index}
            className={className}
            style={cssVars({ i: index++ })}
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  ));
}
