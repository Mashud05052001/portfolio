import { cssVars } from "@/src/lib/motion";
import clsx from "clsx";

type TProps = { id?: string; text: string; as?: "h1" | "h2" };

/** A large heading. Its last word, or the full stop after a single word, has
    the accent colour. */
export default function Heading({ id, text, as: Tag = "h2" }: TProps) {
  const words = text.trim().split(/\s+/);
  const hasFullStop = words.length === 1 && /\w$/.test(text.trim());

  return (
    <Tag id={id} data-fx="words" className="heading text-balance">
      {words.map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className="heading-word">
            <span
              style={cssVars({ i: index })}
              className={clsx(
                words.length > 1 && index === words.length - 1 && "text-accent",
              )}
            >
              {word}
            </span>
          </span>
        </span>
      ))}
      {hasFullStop && (
        <span aria-hidden className="heading-word">
          <span style={cssVars({ i: 1 })} className="text-accent">
            .
          </span>
        </span>
      )}
    </Tag>
  );
}
