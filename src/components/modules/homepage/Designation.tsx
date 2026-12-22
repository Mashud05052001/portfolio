import { getResumeUrl, getVisibleSections } from "@/src/lib/content";
import { TContent } from "@/src/types";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { CSSProperties } from "react";
import RotatingPhrase from "../../animation/RotatingPhrase";
import SignalWave from "../../animation/SignalWave";
import Portrait from "./Portrait";

const delay = (ms: number) => ({ "--delay": ms }) as CSSProperties;

export default function Designation({ content }: { content: TContent }) {
  const { profile } = content;
  const words = profile.name.split(/\s+/);
  const hasProjects = getVisibleSections(content).some(
    ({ id }) => id === "projects",
  );
  const socials = [
    { label: "GitHub profile", href: profile.github, icon: Github },
    { label: "LinkedIn profile", href: profile.linkedin, icon: Linkedin },
    { label: "Send an email", href: `mailto:${profile.email}`, icon: Mail },
  ];
  let letterIndex = 0;

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative overflow-hidden"
    >
      <SignalWave className="absolute inset-x-0 bottom-0 h-40 w-full sm:h-44" />
      <div className="section-container relative grid items-center gap-12 pb-44 pt-12 lg:min-h-[calc(100svh-73px)] lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16 lg:pb-40 lg:pt-8 xl:grid-cols-[minmax(0,1fr)_23rem]">
        <div>
          <p className="rise font-semibold text-audio" style={delay(0)}>
            {profile.headline}
          </p>
          <h1
            aria-label={profile.name}
            className="mt-4 font-display text-[clamp(3rem,13vw,4.5rem)] font-extrabold leading-[0.95] tracking-tight lg:text-[clamp(4.5rem,min(7.4vw,12svh),6.5rem)]"
          >
            {words.map((word) => (
              <span key={word} aria-hidden className="block whitespace-nowrap">
                {word.split("").map((letter) => (
                  <span
                    key={letterIndex}
                    className="letter inline-block"
                    style={{ "--i": letterIndex++ } as CSSProperties}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p
            className="rise mt-6 font-display text-2xl font-semibold sm:text-3xl"
            style={delay(700)}
          >
            {profile.buildsLead} <RotatingPhrase phrases={profile.builds} />
          </p>
          <p
            className="rise mt-4 max-w-xl text-lg leading-8 text-muted"
            style={delay(800)}
          >
            {profile.intro}
          </p>
          <div
            className="rise mt-8 flex flex-wrap items-center gap-3"
            style={delay(900)}
          >
            {hasProjects && (
              <a href="#projects" className="primary-action">
                {profile.workButton}
                <ArrowDown className="h-4 w-4" />
              </a>
            )}
            <a
              href={getResumeUrl(content)}
              download={`${words.join("-")}-Resume.pdf`}
              className="secondary-action bg-bg/70"
            >
              <Download className="h-4 w-4" />
              {profile.resumeButton}
            </a>
            <div className="flex">
              {socials.map(
                ({ label, href, icon: Icon }) =>
                  href && (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      {...(href.startsWith("http") && {
                        target: "_blank",
                        rel: "noreferrer",
                      })}
                      className="icon-link"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ),
              )}
            </div>
          </div>
        </div>
        {profile.photo && (
          <div className="mx-auto w-full max-w-[17rem] sm:max-w-xs lg:max-w-none">
            <Portrait src={profile.photo} alt={profile.name} />
          </div>
        )}
      </div>
    </section>
  );
}
