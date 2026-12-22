import { getPortfolioContent } from "@/src/lib/content";
import { BrainCircuit, Code2, Terminal } from "lucide-react";
import Section from "../../shared/Section";

const highlightIcons = {
  frontend: Code2,
  backend: Terminal,
  research: BrainCircuit,
};

export default async function AboutMe() {
  const { profile } = await getPortfolioContent();

  return (
    <Section id="about-me" title="About">
      <div className="space-y-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <ul className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
        {profile.highlights.map((highlight) => {
          const Icon = highlightIcons[highlight.icon];

          return (
            <li key={highlight.title}>
              <Icon className="h-5 w-5 text-blue-700 dark:text-blue-300" />
              <h3 className="mt-3 font-semibold text-slate-900 dark:text-white">
                {highlight.title}
              </h3>
              <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {highlight.description}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
