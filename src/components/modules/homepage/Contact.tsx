import { TSectionProps } from "@/src/types";
import { Github, Linkedin, MapPin, Phone } from "lucide-react";
import Reveal from "../../animation/Reveal";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";

export default function Contact({ section, content }: TSectionProps) {
  const { profile } = content;
  const links = [
    {
      icon: Phone,
      text: profile.phone,
      href: profile.phone && `tel:${profile.phone.replace(/[^\d+]/g, "")}`,
    },
    { icon: Linkedin, text: "LinkedIn", href: profile.linkedin },
    { icon: Github, text: "GitHub", href: profile.github },
  ];

  return (
    <section
      id={section.id}
      aria-labelledby="contact-me-title"
      className="section-container py-20 sm:py-32"
    >
      <Reveal>
        <h2
          id="contact-me-title"
          className="max-w-4xl font-display text-5xl font-extrabold leading-none tracking-tight sm:text-7xl lg:text-8xl"
        >
          {section.title}
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="max-w-md text-lg leading-8 text-muted">
            {section.lead}
          </p>
          <p className="mb-5 mt-8">
            <a
              href={`mailto:${profile.email}`}
              className="break-words font-display text-xl font-semibold underline decoration-visual decoration-2 underline-offset-8 transition-colors hover:text-visual sm:text-2xl"
            >
              {profile.email}
            </a>
          </p>
          <CopyEmail email={profile.email} />
          <ul className="mt-8 space-y-1">
            {links.map(
              ({ icon: Icon, text, href }) =>
                href && (
                  <li key={text}>
                    <a
                      href={href}
                      {...(href.startsWith("http") && {
                        target: "_blank",
                        rel: "noreferrer",
                      })}
                      className="inline-flex items-center gap-3 py-2 transition-colors hover:text-visual"
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      {text}
                    </a>
                  </li>
                ),
            )}
            {profile.location && (
              <li className="flex items-center gap-3 py-2">
                <MapPin className="h-5 w-5 shrink-0" />
                {profile.location}
              </li>
            )}
          </ul>
        </Reveal>
        <Reveal
          delay={0.1}
          className="rounded-3xl border border-line bg-surface p-6 sm:p-8"
        >
          <ContactForm email={profile.email} />
        </Reveal>
      </div>
    </section>
  );
}
