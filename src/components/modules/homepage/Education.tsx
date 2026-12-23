import { TSectionProps } from "@/src/types";
import Section from "../../shared/Section";
import EntryList from "./EntryList";

export default function Education({ section, content }: TSectionProps) {
  const items = content.education.map((item) => ({
    id: item._id,
    title: item.course,
    place: item.institution,
    period: item.period,
    result: item.result,
    details: item.details,
  }));

  return (
    <Section section={section} isSplit>
      <EntryList items={items} />
    </Section>
  );
}
