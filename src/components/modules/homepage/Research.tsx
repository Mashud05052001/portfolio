import { getPortfolioContent } from "@/src/lib/content";
import Section from "../../shared/Section";

export default async function Research() {
  const { research } = await getPortfolioContent();

  return (
    <Section id="research" title="Research">
      <div className="space-y-12">
        {research.map((item) => (
          <article key={item._id}>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {item.label} · {item.period}
            </p>
            <h3 className="mt-2 text-xl font-semibold leading-snug text-slate-900 dark:text-white sm:text-2xl">
              {item.title}
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              {item.venue}
            </p>
            <p className="mt-1 font-medium text-blue-700 dark:text-blue-300">
              {item.status}
            </p>

            <dl className="surface-card my-6 grid grid-cols-3 gap-4 p-4 sm:p-6">
              {item.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                    {metric.label}
                  </dt>
                  <dd className="text-xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-600 dark:text-slate-300">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {item.tech.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
