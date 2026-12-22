import ProjectCard from "@/src/components/modules/projects/ProjectCard";
import BackLink from "@/src/components/shared/BackLink";
import { getContent } from "@/src/lib/content";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { sections } = await getContent();

  return {
    title: sections.find(({ id }) => id === "projects")?.title,
    alternates: { canonical: "/projects" },
  };
}

export default async function Page() {
  const { project: projects, sections } = await getContent();
  const title = sections.find(({ id }) => id === "projects")?.title;

  return (
    <div className="section-container py-12 sm:py-16">
      <BackLink href="/#projects" text="Home" />
      <h1 className="page-heading mb-10">{title}</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard project={project} headingLevel="h2" key={project._id} />
        ))}
      </div>
    </div>
  );
}
