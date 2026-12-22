import ProjectCard from "@/src/components/modules/projects/ProjectCard";
import BackLink from "@/src/components/shared/BackLink";
import { getProjects } from "@/src/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
};

export default async function Page() {
  const projects = await getProjects();

  return (
    <div className="section-container py-12 sm:py-16">
      <BackLink href="/#projects" text="Home" />
      <h1 className="page-heading mb-10">Projects</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard project={project} headingLevel="h2" key={project._id} />
        ))}
      </div>
    </div>
  );
}
