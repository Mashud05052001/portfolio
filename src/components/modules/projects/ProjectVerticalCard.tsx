import { TProject } from "@/src/types";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import MotionElement from "../../motionDiv/MotionElement";

type TProps = {
  project: TProject;
  index?: number;
};

export default function ProjectVerticalCard({ project }: TProps) {
  return (
    <MotionElement
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="surface-card surface-card-hover flex flex-col overflow-hidden p-2 md:flex-row"
    >
      <div className="h-56 w-full overflow-hidden rounded-md md:h-auto md:w-1/3">
        <Image
          src={project?.image}
          alt={project?.title}
          width={1000}
          height={1000}
          className="h-full w-full rounded-md object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <Link
            className="font-semibold text-slate-900 duration-100 hover:text-blue-700 dark:text-white dark:hover:text-blue-200 sm:text-xl"
            href={`/projects/${project?._id}`}
          >
            {project?.title}
          </Link>
          <p className="mb-4 mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
            {project?.overview}
          </p>
          <div className="mb-5 flex flex-wrap gap-2">
            {project?.tech.map((tech, i) => (
              <small
                key={i}
                className="soft-chip text-xs"
              >
                {tech}
              </small>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            href={project?.live}
            className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-200"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={20} />
            <small>Live Demo</small>
          </Link>
          <Link
            href={project?.githubClient}
            className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-200"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={20} />
            <small>{project?.githubServer ? "Client" : "Code"}</small>
          </Link>
          {project?.githubServer && (
            <Link
              href={project.githubServer}
              className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-200"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={20} />
              <small>Server</small>
            </Link>
          )}
        </div>
      </div>
    </MotionElement>
  );
}
