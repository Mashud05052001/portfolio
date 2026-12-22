import MotionElement from "../../motionDiv/MotionElement";

const EducationSkeleton = ({ length = 3 }: { length?: number }) => {
  return (
    <section className="site-section" id="education">
      <div className="section-container">
        <MotionElement
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <h2 className="section-heading mb-4">Education</h2>
          <p className="section-copy mx-auto max-w-2xl">
            My academic journey and professional certifications
          </p>
        </MotionElement>
        <div className="surface-card mx-auto max-w-3xl space-y-8 px-4 py-6 sm:px-8 sm:py-8">
          {Array.from({ length: length }).map((_, index) => (
            <div
              key={index}
              className="relative flex animate-pulse gap-4 dark:text-white sm:gap-6 md:gap-8"
            >
              {/* Timeline line */}
              <div className="absolute left-[111px] top-0 block h-full w-[2px] bg-gray-300 dark:bg-gray-700 sm:left-[151px] md:left-[167px]" />

              {/* Date skeleton */}
              <div className="w-24 shrink-0 space-y-1 pt-1 text-sm sm:w-32">
                <div className="h-4 w-16 rounded bg-gray-300 dark:bg-gray-700" />
                <div className="h-4 w-10 rounded bg-gray-300 dark:bg-gray-700" />
              </div>

              {/* Timeline dot skeleton */}
              <div className="z-10 mt-2 flex h-4 w-4 shrink-0">
                <div className="h-full w-full rounded-full bg-gray-300 dark:bg-gray-700" />
              </div>

              {/* Content skeleton */}
              <div className="flex-1 pb-8 space-y-2">
                <div className="h-6 w-3/4 rounded bg-gray-300 dark:bg-gray-700" />
                <div className="h-4 w-1/2 rounded bg-gray-300 dark:bg-gray-700" />
                <div className="h-4 w-full rounded bg-gray-300 dark:bg-gray-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSkeleton;
