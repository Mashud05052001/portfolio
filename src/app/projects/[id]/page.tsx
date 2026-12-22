import ProjectLinks from "@/src/components/modules/projects/ProjectLinks";
import BackLink from "@/src/components/shared/BackLink";
import HtmlDescription from "@/src/components/shared/HtmlDescription";
import { getProject, getProjects } from "@/src/lib/content";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

type TProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return (await getProjects()).map(({ _id }) => ({ id: _id }));
}

export async function generateMetadata({ params }: TProps): Promise<Metadata> {
  const project = await getProject((await params).id);
  if (!project) notFound();

  const { title, overview, image, _id } = project;
  const url = `/projects/${_id}`;

  return {
    title,
    description: overview,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: overview,
      url,
      images: [typeof image === "string" ? image : image.src],
    },
  };
}

export default async function SingleProject({ params }: TProps) {
  const project = await getProject((await params).id);
  if (!project) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <BackLink href="/projects" text="All projects" />
      <h1 className="page-heading">{project.title}</h1>
      <p className="mb-6 mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
        {project.overview}
      </p>
      <ProjectLinks project={project} />

      <div className="relative my-8 aspect-video overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          priority
          sizes="(min-width: 768px) 720px, 100vw"
          className="object-cover object-top"
        />
      </div>

      <ul className="mb-10 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tech.map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>
      <HtmlDescription description={project.description} />
    </article>
  );
}
