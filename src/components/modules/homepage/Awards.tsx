import { cssVars } from "@/src/lib/motion";
import { TSectionProps } from "@/src/types";
import CountUp from "../../animation/CountUp";
import Section from "../../shared/Section";

export default function Awards({ section, content }: TSectionProps) {
  return (
    <Section section={section}>
      <ul className="cards grid gap-6 md:grid-cols-2">
        {content.award.map((award, index) => (
          <li
            key={award._id}
            data-fx="card"
            style={cssVars({ i: index })}
            className="card is-link p-6 sm:p-7"
          >
            <p className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-[15px]">
              <span className="font-semibold">{award.organization}</span>
              <span className="font-mono text-[13px] text-muted">
                {award.period}
              </span>
            </p>
            {award.highlight && (
              <p className="mt-5 text-[clamp(44px,4.6vw,60px)] font-semibold leading-none tracking-[-0.05em] text-accent">
                <CountUp value={award.highlight} />
              </p>
            )}
            <h3 className="mt-4 text-xl font-semibold">{award.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-body">
              {award.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
