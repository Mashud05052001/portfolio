import { TSectionProps } from "@/src/types";
import Section from "../../shared/Section";
import Timeline from "./Timeline";

export default function Experience({ section, content }: TSectionProps) {
  const items = content.experience.map((item) => ({
    id: item._id,
    period: item.period,
    title: item.designation,
    place: [item.company, item.location].filter(Boolean).join(", "),
    children: (
      <>
        {item.description && (
          <p className="mt-2 max-w-3xl whitespace-pre-line leading-7 text-muted">
            {item.description}
          </p>
        )}
        {item.technologies && item.technologies.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
            {item.technologies.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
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
