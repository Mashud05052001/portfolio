import { getCollection } from "@/src/lib/api";
import { TClassName, TProject } from "@/src/types";
import Link from "next/link";
import MotionElement from "../../motionDiv/MotionElement";
import CommonButton from "../../shared/CommonButton";
import ProjectCart from "../projects/ProjectCart";

export default async function Projects({ className }: TClassName) {
  const allProjects = await getCollection<TProject>("project?sort=order&limit=4");

  return (
    <section className={`site-section ${className}`} id="projects">
      <div className="section-container">
        <MotionElement
          as="h2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-heading mb-14 text-center"
        >
          Featured Projects
        </MotionElement>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allProjects.length ? (
            allProjects.map((project, index) => (
              <ProjectCart index={index} project={project} key={project._id} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-600 dark:text-gray-300">
              Projects will be available soon.
            </p>
          )}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/projects">
            <CommonButton buttonText="View All Projects" className="" />
          </Link>
        </div>
      </div>
    </section>
  );
}
