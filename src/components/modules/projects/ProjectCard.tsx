import { cssVars } from "@/src/lib/motion";
import { TProject } from "@/src/types";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import BrowserWindow from "../../shared/BrowserWindow";
import TagList from "../../shared/TagList";
import ProjectLinks from "./ProjectLinks";

const COLUMNS = 2;

type TProps = {
  project: TProject;
  index: number;
  headingLevel: "h2" | "h3";
};

export default function ProjectCard({
  project,
  index,
  headingLevel: Heading,
}: TProps) {
  return (
    <article
      data-fx="card"
      style={cssVars({ i: index % COLUMNS })}
      className="card is-link"
    >
      <div className="window-area">
        <div className="window-slide">
          <BrowserWindow
            url={project.live}
            image={project.image}
            sizes="(min-width: 768px) 45vw, 90vw"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6 sm:px-[26px]">
        <div className="flex items-center justify-between gap-3">
          <Heading className="text-xl font-semibold">
            {/* The link covers the whole card. */}
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:rounded-2xl"
            >
              {project.title}
            </Link>
          </Heading>
          <ArrowUpRight aria-hidden className="card-arrow h-5 w-5 flex-none" />
        </div>
        <p className="flex-1 text-[15px] leading-relaxed text-body">
          {project.overview}
        </p>
        <TagList tags={project.tech} className="my-1.5" />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
