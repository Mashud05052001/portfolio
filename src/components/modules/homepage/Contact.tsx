import { TSectionProps } from "@/src/types";
import Letters from "../../animation/Letters";
import RollText from "../../shared/RollText";
import { SectionNumber } from "../../shared/Section";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";

export default function Contact({ section, content }: TSectionProps) {
  const { profile } = content;
  const links = [
    {
      text: profile.phone,
      href: profile.phone && `tel:${profile.phone.replace(/[^\d+]/g, "")}`,
    },
    { text: "LinkedIn ↗", href: profile.linkedin },
    { text: "GitHub ↗", href: profile.github },
  ];

  return (
    <section
      id={section.id}
      aria-labelledby="contact-me-title"
      className="numbered wrap"
    >
      <div data-fx="rule" className="rule" />
      <div className="flex flex-col items-center gap-6 pb-12 pt-20 text-center sm:pt-28">
        <SectionNumber section={section} />
        <h2
          id="contact-me-title"
          aria-label={section.title}
          data-fx="letters"
          data-lean
          className="max-w-[16ch] text-balance text-[clamp(2.75rem,7.4vw,6.5rem)] font-semibold leading-none tracking-[-0.05em]"
        >
          <Letters text={section.title} className="big-letter" />
        </h2>
        {section.lead && (
          <p data-fx="rise" className="max-w-[46ch] text-pretty text-body">
            {section.lead}
          </p>
        )}
        <div
          data-fx="rise"
          className="flex max-w-full flex-wrap justify-center gap-3 pt-2"
        >
          <CopyEmail email={profile.email} />
          {links.map(
            ({ text, href }) =>
              text &&
              href && (
                <a
                  key={text}
                  href={href}
                  {...(href.startsWith("http") && {
                    target: "_blank",
                    rel: "noreferrer",
                  })}
                  className="btn btn-line"
                >
                  <RollText text={text} />
                </a>
              ),
          )}
        </div>
        {profile.location && (
          <p data-fx="rise" className="font-mono text-[13px] text-muted">
            {profile.location}
          </p>
        )}
        <div
          data-fx="rise"
          className="card mt-8 w-full max-w-2xl p-6 text-left sm:p-8"
        >
          <ContactForm email={profile.email} />
        </div>
      </div>
    </section>
  );
}
