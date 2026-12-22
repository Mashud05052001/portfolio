import { getPortfolioContent, getProjects } from "@/src/lib/content";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Section from "../../shared/Section";
import ProjectStack from "../projects/ProjectStack";

const FEATURED_COUNT = 4;

export default async function Projects() {
  const [projects, { profile }] = await Promise.all([
    getProjects(),
    getPortfolioContent(),
  ]);

  return (
    <Section id="projects" title="Projects" lead={profile.projectsLead}>
      <ProjectStack projects={projects.slice(0, FEATURED_COUNT)} />
      {projects.length > FEATURED_COUNT && (
        <Link href="/projects" className="text-link mt-10">
          All projects <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </Section>
  );
}
