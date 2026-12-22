import { getPortfolioContent } from "@/src/lib/content";
import Image from "next/image";
import Section from "../../shared/Section";

export default async function Skills() {
  const { skillGroups } = await getPortfolioContent();

  return (
    <Section id="skills" title="Skills">
      <div className="space-y-6">
        {skillGroups.map((group) => (
          <div
            key={group._id}
            className="grid gap-3 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
          >
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white sm:pt-1.5">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="inline-flex h-8 items-center gap-2 rounded-md bg-slate-100 px-2.5 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {skill.image && (
                    <Image
                      src={skill.image}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 dark:h-5 dark:w-5 dark:rounded dark:bg-white dark:p-0.5"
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
