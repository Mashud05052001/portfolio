import { TSectionProps } from "@/src/types";
import Link from "next/link";
import Section from "../../shared/Section";
import ProjectCard from "../projects/ProjectCard";

const FEATURED_COUNT = 4;

export default function Projects({ section, content }: TSectionProps) {
  const projects = content.project;

  return (
    <Section section={section}>
      <div className="cards grid gap-6 md:grid-cols-2">
        {projects.slice(0, FEATURED_COUNT).map((project, index) => (
          <ProjectCard
            key={project._id}
            project={project}
            index={index}
            headingLevel="h3"
          />
        ))}
      </div>
      {projects.length > FEATURED_COUNT && (
        <Link href="/projects" className="underline-link mt-10 inline-block">
          All projects ↗
        </Link>
      )}
    </Section>
  );
}
