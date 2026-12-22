import TimelineItem from "@/src/components/comps/TimeLineItem";
import { getCollection } from "@/src/lib/api";
import { TClassName, TEducation } from "@/src/types";
import MotionElement from "../../motionDiv/MotionElement";

export default async function Education({ className }: TClassName) {
  const allEducation = await getCollection<TEducation>("education?sort=order");

  return (
    <section className={`site-section ${className} `} id="education">
      <div className="section-container">
        <MotionElement
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <h2 className="section-heading mb-4">
            Education
          </h2>
          <p className="section-copy mx-auto max-w-2xl">
            My academic journey and professional certifications
          </p>
        </MotionElement>
        <div className="surface-card mx-auto max-w-3xl px-4 py-6 sm:px-8 sm:py-8">
          {allEducation.length ? (
            allEducation.map((item, index) => (
              <TimelineItem key={item._id} index={index} education={item} />
            ))
          ) : (
            <p className="text-center text-gray-600 dark:text-gray-300">
              Education details will be available soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
