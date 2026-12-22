import { TSectionProps } from "@/src/types";
import Section from "../../shared/Section";
import Timeline from "./Timeline";

export default function Education({ section, content }: TSectionProps) {
  const items = content.education.map((item) => ({
    id: item._id,
    period: item.period,
    title: item.course,
    place: item.institution,
    children: (
      <>
        {item.result && (
          <p className="mt-1 font-semibold text-audio">{item.result}</p>
        )}
        {item.details && (
          <p className="mt-2 leading-7 text-muted">{item.details}</p>
        )}
      </>
    ),
  }));

  return (
    <Section section={section}>
      <Timeline items={items} />
    </Section>
  );
}
