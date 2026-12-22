import ProjectNotFound from "@/src/components/modules/projects/ProjectNotFound";
import MotionElement from "@/src/components/motionDiv/MotionElement";
import HtmlDescription from "@/src/components/shared/HtmlDescription";
import { getItem } from "@/src/lib/api";
import { TProject } from "@/src/types";
import { ExternalLink, Github, UndoDot } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type SingleProjectProps = {
  params: Promise<{ id: string }>;
};

export default async function SingleProject({ params }: SingleProjectProps) {
  const { id: projectId } = await params;
  const projectData = await getItem<TProject>(`project/${projectId}`);

  if (!projectData) {
    return <ProjectNotFound />;
  }

  return (
    <div className="section-container py-10">
      {/* Project Image with Title and Category Overlay */}
      <div className="relative mb-8 h-72 w-full overflow-hidden rounded-lg shadow-xl shadow-slate-300/50 dark:shadow-black/30 md:h-96">
        <Image
          src={projectData.image}
          alt={projectData.title}
          className="h-full w-full object-cover"
          fill
          sizes="(min-width: 768px) 896px, 100vw"
        />
        {/* Title */}
        <div className="absolute inset-0 bg-slate-950/60 px-4 text-center text-white">
          <div className="absolute bottom-8 left-4 right-4 text-start sm:left-8 sm:right-8">
            <h1 className="text-3xl font-bold md:text-4xl">
              {projectData?.title}
            </h1>
          </div>
        </div>
        {/* Back  */}
        <MotionElement
          as="h2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="absolute top-4 left-4"
        >
          <div className="relative">
            <Link
              href={"/projects"}
              className="absolute -top-0.5 flex items-center gap-x-2 rounded-md bg-white/90 px-3 py-2 text-slate-800 shadow-sm backdrop-blur hover:text-blue-700"
            >
              <UndoDot size={30} />
              Back
            </Link>
          </div>
        </MotionElement>
      </div>

      {/* Project Overview */}
      <div className="surface-card mb-6 p-5 text-base leading-8 text-slate-700 dark:text-slate-300 sm:text-lg">
        Overview:
        <strong className="pl-2">{projectData?.overview}</strong>
      </div>

      <div className="surface-card mt-6 flex flex-col justify-between gap-8 p-5 sm:flex-row">
        {/* Tech Stack */}
        <div>
          <h3 className="mb-3 text-xl font-semibold">Technologies Used</h3>
          <div className="flex flex-wrap gap-2">
            {projectData?.tech.map((tech, index) => (
              <span
                key={index}
                className="soft-chip"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="min-w-72 sm:ml-4">
          <h3 className="mb-3 text-xl font-semibold">Live Links</h3>
          <div className="flex flex-wrap gap-5 pl-2 sm:pl-0">
            <Link
              href={projectData?.live}
              className="flex items-center gap-2 font-medium text-slate-700 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-200"
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={20} />
              <small>Live Demo</small>
            </Link>
            <Link
              href={projectData?.githubClient}
              className="flex items-center gap-2 font-medium text-slate-700 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-200"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={20} />
              <small>{projectData?.githubServer ? "Client" : "Code"}</small>
            </Link>
            {projectData?.githubServer && (
              <Link
                href={projectData.githubServer}
                className="flex items-center gap-2 font-medium text-slate-700 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-200"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={20} />
                <small>Server</small>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Project Description */}
      <div className="surface-card mt-8 p-5 sm:p-8">
        <HtmlDescription description={projectData?.description} />
      </div>
    </div>
  );
}
