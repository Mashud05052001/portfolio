import { TSectionProps } from "@/src/types";
import CountUp from "../../animation/CountUp";
import Reveal from "../../animation/Reveal";
import Section from "../../shared/Section";

export default function Awards({ section, content }: TSectionProps) {
  return (
    <Section section={section}>
      <ul className="grid gap-6 md:grid-cols-2">
        {content.award.map((award, index) => (
          <li key={award._id}>
            <Reveal
              delay={index * 0.1}
              className="h-full rounded-3xl border border-line bg-surface p-6 sm:p-10"
            >
              {award.highlight && (
                <p className="font-display text-6xl font-bold tracking-tight text-visual sm:text-7xl">
                  <CountUp value={award.highlight} />
                </p>
              )}
              <h3 className="mt-6 font-display text-2xl font-semibold">
                {award.title}
              </h3>
              <p className="mt-1 text-muted">
                {award.organization} · {award.period}
              </p>
              <p className="mt-4 leading-7 text-muted">{award.description}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
