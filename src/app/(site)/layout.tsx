import SiteShell from "@/src/components/shared/SiteShell";
import { getContent } from "@/src/lib/content";
import { Metadata } from "next";
import { ThemeProvider } from "next-themes";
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
  return (
    // Starts with the setting of the visitor's device. The dashboard remembers
    // its own choice, so the two don't change each other.
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      storageKey="site-theme"
    >
      <SiteShell>{children}</SiteShell>
    </ThemeProvider>
  );
}
