import { TSectionProps } from "@/src/types";
import { BrainCircuit, Code2, Terminal } from "lucide-react";
import Reveal from "../../animation/Reveal";
import ScrollFillText from "../../animation/ScrollFillText";
import Section from "../../shared/Section";

const highlightIcons = {
  frontend: Code2,
  backend: Terminal,
  research: BrainCircuit,
};

export default function AboutMe({ section, content }: TSectionProps) {
  const { profile } = content;
  const [opening, ...rest] = profile.about;

  return (
    <Section section={section}>
      <ScrollFillText
        text={opening}
        className="max-w-5xl font-display text-2xl font-medium leading-snug sm:text-4xl sm:leading-snug"
      />
      {rest.map((paragraph) => (
        <Reveal key={paragraph} className="mt-8 max-w-2xl">
          <p className="text-lg leading-8 text-muted">{paragraph}</p>
        </Reveal>
      ))}
      {profile.highlights.length > 0 && (
        <ul className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {profile.highlights.map((highlight, index) => {
            const Icon = highlightIcons[highlight.icon];

            return (
              <li key={highlight.title}>
                <Reveal
                  delay={index * 0.1}
                  className="border-t border-line pt-6"
                >
                  <Icon className="h-6 w-6 text-visual" />
                  <h3 className="mt-4 font-display text-xl font-semibold">
                    {highlight.title}
                  </h3>
                  <p className="mt-2 leading-7 text-muted">
                    {highlight.description}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}
