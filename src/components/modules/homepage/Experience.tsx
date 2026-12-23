import { TSectionProps } from "@/src/types";
import Section from "../../shared/Section";
import TagList from "../../shared/TagList";
import EntryList from "./EntryList";

export default function Experience({ section, content }: TSectionProps) {
  const items = content.experience.map((item) => {
    const { description, technologies = [] } = item;

    return {
      id: item._id,
      title: item.designation,
      place: [item.company, item.location].filter(Boolean).join(", "),
      period: item.period,
      details: (description || technologies.length > 0) && (
        <>
          {description}
          {technologies.length > 0 && (
            <TagList tags={technologies} className="mt-4" />
          )}
        </>
      ),
    };
  });

  return (
    <Section section={section} isSplit>
      <EntryList items={items} />
    </Section>
  );
}
