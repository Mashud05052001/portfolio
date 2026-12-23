import ProjectCard from "@/src/components/modules/projects/ProjectCard";
import BackLink from "@/src/components/shared/BackLink";
import Heading from "@/src/components/shared/Heading";
import { getContent, isSectionVisible } from "@/src/lib/content";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { sections } = await getContent();

  return {
    title: sections.find(({ id }) => id === "projects")?.title,
    alternates: { canonical: "/projects" },
  };
}

export default async function Page() {
  const content = await getContent();
  if (!isSectionVisible(content, "projects")) notFound();

  const { project: projects, sections } = content;
  const title = sections.find(({ id }) => id === "projects")?.title ?? "";

  return (
    <div className="wrap py-12 sm:py-20">
      <BackLink href="/#projects" text="Home" />
      <div className="mb-12 mt-6">
        <Heading as="h1" text={title} />
      </div>
      <div className="cards grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project._id}
            project={project}
            index={index}
            headingLevel="h2"
          />
        ))}
      </div>
    </div>
  );
}
