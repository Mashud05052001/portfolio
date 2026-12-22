import { getPortfolioContent } from "@/src/lib/content";
import EntryList from "../../shared/EntryList";
import Section from "../../shared/Section";

export default async function Education() {
  const { education } = await getPortfolioContent();

  return (
    <Section id="education" title="Education">
      <EntryList
        items={education.map(({ course, institution, details, ...item }) => ({
          ...item,
          title: course,
          organization: institution,
          description: details,
        }))}
      />
    </Section>
  );
}
