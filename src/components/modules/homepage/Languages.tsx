import { TSectionProps } from "@/src/types";
import Reveal from "../../animation/Reveal";
import Section from "../../shared/Section";

export default function Languages({ section, content }: TSectionProps) {
  return (
    <Section section={section}>
      <Reveal>
        <dl className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {content.language.map((language) => (
            <div key={language._id} className="border-t border-line pt-5">
              <dt className="font-display text-xl font-semibold">
                {language.name}
              </dt>
              <dd className="mt-1 text-muted">{language.level}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
