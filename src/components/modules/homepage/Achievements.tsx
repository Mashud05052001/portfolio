import { getPortfolioContent } from "@/src/lib/content";
import CountUp from "../../animation/CountUp";
import Reveal from "../../animation/Reveal";
import Section from "../../shared/Section";

export default async function Achievements() {
  const { leadership, awards, languages } = await getPortfolioContent();

  return (
    <>
      <Section id="awards" title="Awards">
        <ul className="grid gap-6 md:grid-cols-2">
          {awards.map((award, index) => (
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

      <Section id="leadership" title="Leadership">
        <ul className="border-b border-line">
          {leadership.map((role) => (
            <li key={role._id}>
              <Reveal className="grid gap-x-10 gap-y-2 border-t border-line py-8 md:grid-cols-2">
                <div>
                  <h3 className="font-display text-2xl font-semibold">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-muted">{role.organization}</p>
                </div>
                <div>
                  <p className="font-semibold text-audio">{role.period}</p>
                  <p className="mt-1 leading-7 text-muted">
                    {role.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-14">
          <h3 className="font-display text-2xl font-semibold">Languages</h3>
          <dl className="mt-4 grid gap-6 sm:grid-cols-2">
            {languages.map((language) => (
              <div key={language._id}>
                <dt className="font-semibold">{language.name}</dt>
                <dd className="mt-1 text-muted">{language.level}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>
    </>
  );
}
