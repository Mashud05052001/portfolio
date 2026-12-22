import { getProjects } from "@/src/lib/content";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Section from "../../shared/Section";
import ProjectCard from "../projects/ProjectCard";

const FEATURED_COUNT = 4;

export default async function Projects() {
  const projects = await getProjects();

  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.slice(0, FEATURED_COUNT).map((project) => (
          <ProjectCard project={project} headingLevel="h3" key={project._id} />
        ))}
      </div>
      {projects.length > FEATURED_COUNT && (
        <Link href="/projects" className="text-link mt-8">
          All projects <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </Section>
  );
}
