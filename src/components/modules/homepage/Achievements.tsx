import { getPortfolioContent } from "@/src/lib/content";
import EntryList from "../../shared/EntryList";
import Section from "../../shared/Section";

export default async function Achievements() {
  const { leadership, awards, languages } = await getPortfolioContent();

  return (
    <>
      <Section id="leadership" title="Leadership">
        <EntryList items={leadership} />
      </Section>
      <Section id="awards" title="Awards">
        <EntryList items={awards} />
      </Section>
      <Section id="languages" title="Languages">
        <dl className="grid gap-6 sm:grid-cols-2">
          {languages.map((language) => (
            <div key={language._id}>
              <dt className="font-semibold text-slate-900 dark:text-white">
                {language.name}
              </dt>
              <dd className="mt-1 text-slate-600 dark:text-slate-300">
                {language.level}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
