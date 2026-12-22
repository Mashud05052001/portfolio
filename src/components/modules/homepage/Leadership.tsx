import { TSectionProps } from "@/src/types";
import Reveal from "../../animation/Reveal";
import Section from "../../shared/Section";

export default function Leadership({ section, content }: TSectionProps) {
  return (
    <Section section={section}>
      <ul className="border-b border-line">
        {content.leadership.map((role) => (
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
                <p className="mt-1 leading-7 text-muted">{role.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
