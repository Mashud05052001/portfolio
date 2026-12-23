import { getResumeUrl, getVisibleSections } from "@/src/lib/content";
import { cssVars } from "@/src/lib/motion";
import { TContent } from "@/src/types";
import { ArrowRight, Download } from "lucide-react";
import Letters from "../../animation/Letters";
import SignalWave from "../../animation/SignalWave";
import TypedPhrase from "../../animation/TypedPhrase";
import RollText from "../../shared/RollText";
import Portrait from "./Portrait";

export default function Designation({ content }: { content: TContent }) {
  const { profile } = content;
  const hasProjects = getVisibleSections(content).some(
    ({ id }) => id === "projects",
  );
  const links = [
    { text: "GitHub ↗", href: profile.github },
    { text: "LinkedIn ↗", href: profile.linkedin },
    { text: "Email ↗", href: `mailto:${profile.email}` },
  ];

  return (
    <section id="home" aria-label="Introduction" data-loops className="hero">
      <div aria-hidden className="hero-dots" />
      <div aria-hidden className="hero-glow" />
      <SignalWave className="absolute inset-x-0 bottom-0 -z-10 h-40 w-full sm:h-44" />
      <div className="wrap grid items-center gap-x-16 gap-y-10 pb-44 pt-8 lg:min-h-[min(calc(100svh-64px),60rem)] lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:pt-12">
        <div className="hero-text space-y-7">
          <div className="drift" style={cssVars({ depth: 20 })}>
            <p
              className="load-in inline-flex items-center gap-2.5 rounded-2xl border border-line bg-surface py-1.5 pl-3 pr-3.5 text-sm text-body"
              style={cssVars({ wait: "50ms" })}
            >
              <span aria-hidden className="status-dot" />
              {[profile.headline, profile.location].filter(Boolean).join(" · ")}
            </p>
          </div>
          <div className="hero-title">
            <h1
              aria-label={profile.name}
              data-ripple
              className="drift"
              style={cssVars({ depth: 40 })}
            >
              <Letters text={profile.name} className="letter" />
            </h1>
            <p className="drift" style={cssVars({ depth: 70 })}>
              <span
                className="load-in block text-muted"
                style={cssVars({ wait: "0.6s" })}
              >
                {profile.buildsLead}
              </span>{" "}
              <TypedPhrase phrases={profile.builds} />
            </p>
          </div>
          <div className="drift" style={cssVars({ depth: 100 })}>
            <p
              className="load-in max-w-[52ch] text-pretty text-body sm:text-[19px]"
              style={cssVars({ wait: "0.9s" })}
            >
              {profile.intro}
            </p>
          </div>
          <div className="drift" style={cssVars({ depth: 130 })}>
            <div
              className="load-in flex flex-wrap gap-3"
              style={cssVars({ wait: "1s" })}
            >
              {hasProjects && (
                <a href="#projects" className="btn btn-solid">
                  <RollText text={profile.workButton} />
                  <ArrowRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={getResumeUrl(content)}
                download={`${profile.name.split(/\s+/).join("-")}-Resume.pdf`}
                className="btn btn-line bg-bg"
                style={cssVars({ nudge: "0, 2px" })}
              >
                <RollText text={profile.resumeButton} />
                <Download className="h-4 w-4" />
              </a>
            </div>
            <ul
              className="load-in mt-7 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] text-muted"
              style={cssVars({ wait: "1.1s" })}
            >
              {links.map(
                ({ text, href }) =>
                  href && (
                    <li key={text}>
                      <a
                        href={href}
                        {...(href.startsWith("http") && {
                          target: "_blank",
                          rel: "noreferrer",
                        })}
                        className="underline-link py-1"
                      >
                        {text}
                      </a>
                    </li>
                  ),
              )}
            </ul>
          </div>
        </div>
        {profile.photo && <Portrait src={profile.photo} alt={profile.name} />}
      </div>
    </section>
  );
}
