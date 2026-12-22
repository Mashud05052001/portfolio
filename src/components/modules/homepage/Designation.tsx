import { getPortfolioContent } from "@/src/lib/content";
import { Download, FileText, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

export default async function Designation() {
  const { profile } = await getPortfolioContent();

  return (
    <section id="home" aria-label="Introduction">
      <div className="section-container grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:py-24">
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl font-medium text-blue-700 dark:text-blue-300">
            {profile.headline}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="primary-action"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </a>
            <a
              href={profile.resume}
              download={`${profile.name.replaceAll(" ", "-")}-Resume.pdf`}
              className="secondary-action"
            >
              <Download className="h-4 w-4" />
              Download
            </a>
          </div>
          <div className="-ml-3 mt-4 flex">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="icon-link"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="icon-link"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send an email"
              className="icon-link"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="relative order-first aspect-square w-40 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 md:order-none md:aspect-[4/5] md:w-full">
          <Image
            src={profile.photo}
            alt={profile.name}
            fill
            priority
            sizes="(min-width: 768px) 320px, 160px"
            className="object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
}
