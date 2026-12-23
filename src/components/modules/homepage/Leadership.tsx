import { TSectionProps } from "@/src/types";
import Section from "../../shared/Section";
import EntryList from "./EntryList";

export default function Leadership({ section, content }: TSectionProps) {
  const items = content.leadership.map((role) => ({
    id: role._id,
    title: role.title,
    place: role.organization,
    period: role.period,
    result: role.highlight,
    details: role.description,
  }));

  return (
    <Section section={section} isSplit>
      <EntryList items={items} />
    </Section>
  );
}
