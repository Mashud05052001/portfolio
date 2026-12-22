import { getPortfolioContent } from "@/src/lib/content";
import Image from "next/image";
import Reveal from "../../animation/Reveal";
import Section from "../../shared/Section";

export default async function Skills() {
  const { skillGroups } = await getPortfolioContent();

  return (
    <Section id="skills" title="Skills">
      <div className="border-b border-line">
        {skillGroups.map((group) => (
          <Reveal
            key={group._id}
            className="grid gap-4 border-t border-line py-6 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-8"
          >
            <h3 className="font-display text-xl font-semibold">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="inline-flex h-10 items-center gap-2.5 rounded-full border border-line bg-surface px-4 text-sm font-medium transition duration-300 hover:-translate-y-1 hover:border-audio"
                >
                  {skill.image && (
                    <Image
                      src={skill.image}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 dark:rounded dark:bg-white dark:p-0.5"
                    />
                  )}
                  {skill.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
