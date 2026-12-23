import { cssVars } from "@/src/lib/motion";
import { TSectionProps } from "@/src/types";
import { BrainCircuit, Code2, Terminal } from "lucide-react";
import Section from "../../shared/Section";

const highlightIcons = {
  frontend: Code2,
  backend: Terminal,
  research: BrainCircuit,
};

export default function AboutMe({ section, content }: TSectionProps) {
  const { profile } = content;
  const [opening, ...rest] = profile.about;
  const words = opening.split(/\s+/);

  return (
    <Section section={section} isSplit>
      {/* The words take on their colour one by one while scrolling. */}
      <p className="fill text-pretty text-[clamp(1.5rem,2.5vw,2rem)] font-medium leading-[1.32] tracking-[-0.02em]">
        {words.map((word, index) => (
          <span key={index} style={cssVars({ at: index / words.length })}>
            {word}{" "}
          </span>
        ))}
      </p>
      {rest.map((paragraph) => (
        <p
          key={paragraph}
          data-fx="rise"
          className="mt-6 max-w-[64ch] text-pretty text-body"
        >
          {paragraph}
        </p>
      ))}
      {profile.highlights.length > 0 && (
        <ul className="mt-10 grid gap-x-8 gap-y-8 border-t border-line pt-7 sm:grid-cols-3">
          {profile.highlights.map(({ icon, title, description }, index) => {
            const Icon = highlightIcons[icon];

            return (
              <li key={title} data-fx="rise" style={cssVars({ i: index })}>
                <Icon className="h-5 w-5 text-accent" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-[15px] text-body">{description}</p>
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}
