import { getPortfolioContent } from "@/src/lib/content";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Section from "../../shared/Section";
import ContactForm from "./ContactForm";

export default async function Contact() {
  const { profile } = await getPortfolioContent();
  const links = [
    { icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, text: profile.phone, href: `tel:${profile.phone}` },
    { icon: Linkedin, text: "LinkedIn", href: profile.linkedin },
    { icon: Github, text: "GitHub", href: profile.github },
  ];

  return (
    <Section id="contact-me" title="Contact">
      <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
        {profile.contactText}
      </p>
      <ul className="mb-10 mt-6 grid gap-x-6 gap-y-1 text-slate-700 dark:text-slate-200 sm:grid-cols-2">
        {links.map(({ icon: Icon, text, href }) => (
          <li key={href}>
            <a
              href={href}
              {...(href.startsWith("http") && {
                target: "_blank",
                rel: "noreferrer",
              })}
              className="inline-flex items-center gap-3 py-2 hover:text-blue-700 dark:hover:text-blue-300"
            >
              <Icon className="h-5 w-5 shrink-0" />
              {text}
            </a>
          </li>
        ))}
        <li className="flex items-center gap-3 py-2">
          <MapPin className="h-5 w-5 shrink-0" />
          {profile.location}
        </li>
      </ul>
      <ContactForm email={profile.email} />
    </Section>
  );
}
