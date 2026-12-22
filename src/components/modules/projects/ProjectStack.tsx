"use client";

import { TProject } from "@/src/types";
import { m, MotionValue, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import ProjectLinks from "./ProjectLinks";

type TCardProps = {
  project: TProject;
  index: number;
  count: number;
  progress: MotionValue<number>;
};

function StackCard({ project, index, count, progress }: TCardProps) {
  // Each card shrinks a little as the ones after it slide over the top.
  const scale = useTransform(
    progress,
    [index / count, 1],
    [1, 1 - (count - 1 - index) * 0.035]
  );

  return (
    <m.li
      className="stack-card"
      style={{ "--index": index, "--scale": scale } as never}
    >
      <article className="group grid overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_-12px_40px_-20px_rgb(0_0_0/0.45)] lg:h-[28rem] lg:grid-cols-[5fr_7fr]">
        <div className="flex flex-col p-6 sm:p-10">
          <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-visual"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-4 leading-7 text-muted">{project.overview}</p>
          <ul className="my-6 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-auto">
            <ProjectLinks project={project} />
          </div>
        </div>
        <div className="relative order-first aspect-video overflow-hidden lg:order-none lg:aspect-auto">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 660px, 100vw"
            className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </article>
    </m.li>
  );
}

export default function ProjectStack({ projects }: { projects: TProject[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96px", "end end"],
  });

  return (
    <ul ref={ref} className="space-y-6 lg:space-y-10">
      {projects.map((project, index) => (
        <StackCard
          key={project._id}
          project={project}
          index={index}
          count={projects.length}
          progress={scrollYProgress}
        />
      ))}
    </ul>
  );
}
