import { getPortfolioContent } from "@/src/lib/content";
import Image from "next/image";
import CountUp from "../../animation/CountUp";
import Reveal from "../../animation/Reveal";

export default async function Stats() {
  const { profile, skillGroups } = await getPortfolioContent();
  const skillsWithIcon = skillGroups
    .flatMap((group) => group.skills)
    .filter((skill) => skill.image);

  return (
    <div className="border-y border-line bg-surface/50">
      <dl className="section-container grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-4">
        {profile.stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 0.08}
            className="flex flex-col-reverse justify-end"
          >
            <dt className="mt-2 text-sm leading-6 text-muted">{stat.label}</dt>
            <dd className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              <CountUp value={stat.value} />
            </dd>
          </Reveal>
        ))}
      </dl>

      {/* Decorative: the same skills are listed in the Skills section. */}
      <div
        aria-hidden
        className="marquee overflow-hidden border-t border-line py-5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="marquee-track flex w-max">
          {[...skillsWithIcon, ...skillsWithIcon].map((skill, index) => (
            <span
              key={index}
              className="flex items-center gap-2.5 pr-10 text-sm font-medium text-muted"
            >
              <Image
                src={skill.image!}
                alt=""
                width={24}
                height={24}
                className="h-6 w-6 dark:rounded dark:bg-white dark:p-0.5"
              />
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
