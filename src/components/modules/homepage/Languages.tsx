import { cssVars } from "@/src/lib/motion";
import { TSectionProps } from "@/src/types";
import Section from "../../shared/Section";

export default function Languages({ section, content }: TSectionProps) {
  return (
    <Section section={section} isSplit>
      <dl className="grid gap-x-8 sm:grid-cols-2">
        {content.language.map((language, index) => (
          <div
            key={language._id}
            data-fx="rise"
            style={cssVars({ i: index })}
            className="border-t border-line py-5"
          >
            <dt className="font-semibold">{language.name}</dt>
            <dd className="mt-1 text-body">{language.level}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
