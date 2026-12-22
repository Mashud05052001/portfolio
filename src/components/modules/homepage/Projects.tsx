import { TSectionProps } from "@/src/types";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Section from "../../shared/Section";
import ProjectStack from "../projects/ProjectStack";

const FEATURED_COUNT = 4;

export default function Projects({ section, content }: TSectionProps) {
  const projects = content.project;

  return (
    <Section section={section}>
      <ProjectStack projects={projects.slice(0, FEATURED_COUNT)} />
      {projects.length > FEATURED_COUNT && (
        <Link href="/projects" className="text-link mt-10">
          All projects <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </Section>
  );
}
