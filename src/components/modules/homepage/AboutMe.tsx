import { Code2, Palette, Terminal } from "lucide-react";
import MotionElement from "../../motionDiv/MotionElement";

export default function AboutMe({ className }: { className?: string }) {
  const skills = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Frontend Development",
      description: "Expert in React, TypeScript, and modern CSS frameworks",
    },
    {
      icon: <Terminal className="w-6 h-6" />,
      title: "Backend Development",
      description: "Proficient in Node.js, Express.js, and database management",
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "UI/UX Design",
      description: "Creating beautiful and intuitive user interfaces",
    },
  ];

  return (
    <section className={`site-section ${className} `} id="about-me">
      <div className="section-container">
        <MotionElement
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <h2 className="section-heading mb-6">
            About Me
          </h2>
          <p className="section-copy">
            I’m Mashudur Rahman Mahi, a Full Stack Developer passionate about
            creating seamless, high-performance web applications. With attention
            to detail and a focus on scalable solutions, I deliver exceptional
            user experiences tailored to business needs.
            <br />
            Beyond coding, I explore new technologies and stay ahead in web
            development, bridging innovation with practicality for impactful
            solutions.
          </p>
        </MotionElement>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => (
            <MotionElement
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="surface-card surface-card-hover h-full p-6 text-center"
            >
              <div className="icon-bubble mx-auto mb-4">
                {skill.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">
                {skill.title}
              </h3>
              <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                {skill.description}
              </p>
            </MotionElement>
          ))}
        </div>
      </div>
    </section>
  );
}
