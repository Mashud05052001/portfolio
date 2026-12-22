import { getPortfolioContent } from "@/src/lib/content";
import Reveal from "../../animation/Reveal";
import TimelineLine from "../../animation/TimelineLine";
import Section from "../../shared/Section";

export default async function Education() {
  const { education } = await getPortfolioContent();

  return (
    <Section id="education" title="Education">
      <div className="relative">
        <TimelineLine />
        <ul className="space-y-14 pl-8 sm:pl-12">
          {education.map((item) => (
            <li key={item._id}>
              <Reveal className="grid gap-x-10 gap-y-2 md:grid-cols-[9rem_minmax(0,1fr)]">
                <p className="font-display text-xl font-semibold text-visual">
                  {item.period}
                </p>
                <div>
                  <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                    {item.course}
                  </h3>
                  <p className="mt-2 text-lg">{item.institution}</p>
                  {item.result && (
                    <p className="mt-1 font-semibold text-audio">
                      {item.result}
                    </p>
                  )}
                  {item.details && (
                    <p className="mt-2 leading-7 text-muted">{item.details}</p>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
