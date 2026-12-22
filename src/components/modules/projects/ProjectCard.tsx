import { TProject } from "@/src/types";
import Image from "next/image";
import Link from "next/link";
import ProjectLinks from "./ProjectLinks";

type TProps = {
  project: TProject;
  headingLevel: "h2" | "h3";
};

export default function ProjectCard({
  project,
  headingLevel: Heading,
}: TProps) {
  return (
    <article className="surface-card flex flex-col overflow-hidden">
      <div className="relative aspect-video border-b border-slate-200 dark:border-slate-800">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="text-lg font-semibold text-slate-900 dark:text-white">
          <Link
            href={`/projects/${project._id}`}
            className="hover:text-blue-700 dark:hover:text-blue-300"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {project.overview}
        </p>
        <ul className="my-4 flex flex-wrap gap-2" aria-label="Technologies">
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
    </article>
  );
}
