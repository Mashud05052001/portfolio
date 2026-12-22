import { contactInfo } from "@/src/components/data";
import { TClassName } from "@/src/types";
import MotionElement from "../../motionDiv/MotionElement";
import ContactButtons from "./ContactButtons";
import ContactForm from "./ContactForm";

export default function Contact({ className }: TClassName) {
  return (
    <section className={`site-section ${className}`} id="contact-me">
      <div className="section-container">
        <MotionElement
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="section-heading mb-4">
            Get in Touch
          </h2>
          <p className="section-copy mx-auto mb-6 max-w-2xl">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions.
          </p>
          <ContactButtons />
        </MotionElement>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contactInfo.map((Info, index) => (
            <MotionElement
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="surface-card surface-card-hover h-full px-4 py-6">
                <div className="icon-bubble mx-auto mb-4">
                  <Info.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">
                  {Info.title}
                </h3>
                {Info.link ? (
                  <a
                    href={Info.link}
                    className="break-words text-slate-600 transition-colors hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-200"
                  >
                    {Info.content}
                  </a>
                ) : (
                  <p className="text-slate-600 dark:text-slate-300">
                    {Info.content}
                  </p>
                )}
              </div>
            </MotionElement>
          ))}
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
