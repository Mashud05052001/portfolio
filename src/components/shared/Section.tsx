import { cssVars } from "@/src/lib/motion";
import { TSection } from "@/src/types";
import clsx from "clsx";
import { ReactNode } from "react";
import Heading from "./Heading";

type TProps = {
  section: TSection;
  /** Puts the content next to the title instead of under it. */
  isSplit?: boolean;
  children: ReactNode;
};

/** The number of the section, and its menu name if the title is different. */
export function SectionNumber({ section }: { section: TSection }) {
  const { title, menuLabel } = section;
  const label = menuLabel === title ? "" : menuLabel;

  return (
    <p
      data-fx="type"
      style={cssVars({ n: label.length + 5 })}
      className="eyebrow count"
    >
      {label}
    </p>
  );
}

export default function Section({ section, isSplit, children }: TProps) {
  const { id, title, lead } = section;

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="numbered wrap">
      <div data-fx="rule" className="rule" />
      <div
        className={clsx(
          "grid gap-y-10 py-20 sm:gap-y-12 sm:py-28",
          isSplit && "gap-x-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
        )}
      >
        <div data-lean className="space-y-4">
          <SectionNumber section={section} />
          <Heading id={`${id}-title`} text={title} />
          {lead && (
            <p
              data-fx="rise"
              className={clsx(
                "text-pretty text-body",
                isSplit ? "max-w-[34ch]" : "max-w-[56ch]",
              )}
            >
              {lead}
            </p>
          )}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
