import MotionElement from "../../motionDiv/MotionElement";

export default function SkillSkeleton() {
  return (
    <section className="site-section" id="skills">
      <div className="section-container">
        <MotionElement
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="section-heading mb-4">Skills</h2>
        </MotionElement>

        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
          {Array.from({ length: 16 }, (_, index) => (
            <MotionElement
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.1 }}
              viewport={{ once: true }}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80"
            >
              {/* Skeleton Avatar */}
              <div className="w-5 h-5 rounded-full bg-gray-400 dark:bg-gray-600" />
              {/* Skeleton Text */}
              <div className="w-20 h-4 bg-gray-300 dark:bg-gray-500 rounded-full" />
            </MotionElement>
          ))}
        </div>
      </div>
    </section>
  );
}
