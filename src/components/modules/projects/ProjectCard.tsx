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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative aspect-video overflow-hidden border-b border-line">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="font-display text-xl font-semibold">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-visual"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="mt-2 text-sm leading-6 text-muted">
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
