import { TProject } from "@/src/types";
import { ExternalLink, Github } from "lucide-react";

export default function ProjectLinks({ project }: { project: TProject }) {
  const links = [
    { text: "Live demo", href: project.live, icon: ExternalLink },
    {
      text: project.githubServer ? "Client code" : "Code",
      href: project.githubClient,
      icon: Github,
    },
    { text: "Server code", href: project.githubServer, icon: Github },
  ];

  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map(
        ({ text, href, icon: Icon }) =>
          href && (
            <a
              key={text}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title}: ${text}`}
              className="text-link"
            >
              <Icon className="h-4 w-4" />
              {text}
            </a>
          )
      )}
    </div>
  );
}
