import { TProject } from "@/src/types";

export default function ProjectLinks({ project }: { project: TProject }) {
  const links = [
    { text: "Live demo", href: project.live },
    {
      text: project.githubServer ? "Client code" : "Code",
      href: project.githubClient,
    },
    { text: "Server code", href: project.githubServer },
  ];

  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] text-muted">
      {links.map(
        ({ text, href }) =>
          href && (
            <a
              key={text}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title}: ${text}`}
              className="underline-link relative z-10 py-1"
            >
              {text} ↗
            </a>
          ),
      )}
    </div>
  );
}
