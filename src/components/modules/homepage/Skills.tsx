import { cssVars } from "@/src/lib/motion";
import { TSectionProps } from "@/src/types";
import Image from "next/image";
import Section from "../../shared/Section";

const COLUMNS = 3;

export default function Skills({ section, content }: TSectionProps) {
  return (
    <Section section={section}>
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {content["skill-group"].map((group, index) => (
          <div
            key={group._id}
            data-fx="rise"
            style={cssVars({ i: index % COLUMNS })}
            className="border-t border-line pt-5"
          >
            <h3 className="text-[15px] font-semibold">{group.title}</h3>
            <ul className="mt-3.5 flex flex-wrap gap-x-[18px] gap-y-2 text-body">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="skill inline-flex items-center gap-2"
                >
                  {skill.image && (
                    <Image
                      src={skill.image}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] dark:rounded dark:bg-white dark:p-0.5"
                    />
                  )}
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
