import SiteShell from "@/src/components/shared/SiteShell";
import { getContent } from "@/src/lib/content";
import { Metadata } from "next";
import { ReactNode } from "react";

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getContent();
  const title = `${profile.name} | ${profile.headline}`;

  return {
    title: { default: title, template: `%s | ${profile.name}` },
    description: profile.intro,
    openGraph: {
      type: "website",
      siteName: profile.name,
      title,
      description: profile.intro,
    },
    twitter: { card: "summary_large_image" },
  };
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
