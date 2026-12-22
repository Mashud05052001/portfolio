import { TSectionProps } from "@/src/types";
import CountUp from "../../animation/CountUp";
import Reveal from "../../animation/Reveal";
import Section from "../../shared/Section";
import ModelDiagram from "./ModelDiagram";

export default function Research({ section, content }: TSectionProps) {
  return (
    <Section section={section}>
      <div className="space-y-16">
        {content.research.map((item) => (
          <article
            key={item._id}
            className="rounded-3xl border border-line bg-surface p-5 sm:p-10"
          >
            <Reveal>
              <p className="text-sm text-muted">
                {item.label} · {item.period}
              </p>
              <h3 className="mt-3 max-w-4xl font-display text-2xl font-semibold leading-tight sm:text-4xl">
                {item.title}
              </h3>
              {item.venue && <p className="mt-4 text-muted">{item.venue}</p>}
              {item.status && (
                <p className="mt-1 font-semibold text-visual">{item.status}</p>
              )}
            </Reveal>

            {item.pipeline && (
              <Reveal className="mt-10">
                <ModelDiagram pipeline={item.pipeline} />
              </Reveal>
            )}

            {item.metrics.length > 0 && (
              <dl className="mt-10 grid gap-6 border-y border-line py-8 sm:grid-cols-3">
                {item.metrics.map((metric, index) => (
                  <Reveal
                    key={metric.label}
                    delay={index * 0.1}
                    className="flex flex-col-reverse justify-end"
                  >
                    <dt className="mt-1 text-muted">{metric.label}</dt>
                    <dd className="font-display text-5xl font-bold tracking-tight lg:text-6xl">
                      <CountUp value={metric.value} />
                    </dd>
                  </Reveal>
                ))}
              </dl>
            )}

            <Reveal className="mt-8 grid gap-8 lg:grid-cols-[1fr_18rem]">
              <ul className="list-disc space-y-3 pl-5 leading-7 text-muted">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul
                className="flex flex-wrap content-start gap-2"
                aria-label="Technologies"
              >
                {item.tech.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          </article>
        ))}
      </div>
    </Section>
  );
}
