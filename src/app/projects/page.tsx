import ProjectVerticalCard from "@/src/components/modules/projects/ProjectVerticalCard";
import MotionElement from "@/src/components/motionDiv/MotionElement";
import { getCollection } from "@/src/lib/api";
import { TProject } from "@/src/types";
import { UndoDot } from "lucide-react";
import Link from "next/link";

export default async function Page() {
  const allProjects = await getCollection<TProject>("project?sort=order");

  return (
    <section className="site-section">
      <div className="section-container">
        <MotionElement
          as="h2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href={"/#projects"}
              className="back-link w-fit"
            >
              <UndoDot size={30} />
              <p className="font-medium">Back to Portfolio</p>
            </Link>
            <h1 className="section-heading">All Projects</h1>
          </div>
        </MotionElement>

        <div className="grid grid-cols-1 gap-6">
          {allProjects.length ? (
            allProjects.map((project, index) => (
              <ProjectVerticalCard
                index={index}
                project={project}
                key={project._id}
              />
            ))
          ) : (
            <p className="text-center text-gray-600 dark:text-gray-300">
              Projects will be available soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
