import { cssVars } from "@/src/lib/motion";
import { TSectionProps } from "@/src/types";
import CountUp from "../../animation/CountUp";
import Section from "../../shared/Section";
import TagList from "../../shared/TagList";
import ModelDiagram from "./ModelDiagram";

export default function Research({ section, content }: TSectionProps) {
  return (
    <Section section={section}>
      <div className="space-y-20">
        {content.research.map((item) => (
          <article key={item._id}>
            <div
              data-fx="rise"
              className="grid gap-x-10 gap-y-3 border-t border-line pt-7 lg:grid-cols-[11rem_minmax(0,1fr)]"
            >
              <p className="font-mono text-[13px] text-muted lg:pt-2">
                {item.label}
                <br />
                {item.period}
              </p>
              <div>
                <h3 className="max-w-[34ch] text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  {item.title}
                </h3>
                {item.venue && <p className="mt-3 text-body">{item.venue}</p>}
                {item.status && (
                  <p className="font-medium text-accent">{item.status}</p>
                )}
              </div>
            </div>

            {item.pipeline && (
              <div data-fx="rise" className="mt-10">
                <ModelDiagram pipeline={item.pipeline} />
              </div>
            )}

            {item.metrics.length > 0 && (
              <dl className="cards mt-10 grid gap-6 sm:grid-cols-3">
                {item.metrics.map((metric, index) => (
                  <div
                    key={metric.label}
                    data-fx="card"
                    style={cssVars({ i: index })}
                    className="card is-link !flex-col-reverse justify-end gap-2 p-6"
                  >
                    <dt className="text-sm text-muted">{metric.label}</dt>
                    <dd className="text-[clamp(40px,4.6vw,60px)] font-semibold leading-none tracking-[-0.05em]">
                      <CountUp value={metric.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div
              data-fx="rise"
              className="mt-10 grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
            >
              <ul className="max-w-[72ch] list-disc space-y-2 pl-5 text-body marker:text-accent">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <TagList tags={item.tech} className="content-start" />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
