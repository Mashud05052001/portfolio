import { TClassName } from "@/src/types";
import { Avatar } from "@nextui-org/avatar";
import { skills } from "../../data";
import MotionElement from "../../motionDiv/MotionElement";

export default function Skills({ className }: TClassName) {
  const skillsData = skills;
  return (
    <section className={`site-section ${className}`} id="skills">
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
          {skillsData
            .sort((a, b) => a?.order! - b?.order!)
            .map((Skill) => (
              <MotionElement
                key={Skill?.order}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.1 }}
                viewport={{ once: true }}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 text-sm font-medium text-slate-700 shadow-sm transition duration-200 hover:border-blue-200 hover:text-blue-700 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-blue-400/50 dark:hover:text-blue-100"
              >
                {/* <Skill.icon className="w-4 h-4" /> */}
                <Avatar
                  src={Skill?.image}
                  alt={Skill?.name}
                  className="w-5 h-5"
                />
                <span>{Skill?.name}</span>
              </MotionElement>
            ))}
        </div>
      </div>
    </section>
  );
}
