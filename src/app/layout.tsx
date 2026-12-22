import "@/src/styles/globals.css";
import { fontDisplay, fontSans } from "@/src/config/fonts";
import { siteConfig } from "@/src/config/site";
import { getPortfolioContent } from "@/src/lib/content";
import clsx from "clsx";
import { Metadata, Viewport } from "next";
import SignalWave from "../components/animation/SignalWave";
import { Navbar } from "../components/shared/Navbar";
import ScrollToTop from "../components/shared/ScrollToTop";
import { Providers } from "./providers";

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getPortfolioContent();
  const title = `${profile.name} | ${profile.headline}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: `%s | ${profile.name}` },
    description: profile.intro,
    openGraph: {
      type: "website",
      siteName: profile.name,
      title,
      description: profile.intro,
    },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/favicon.ico" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1020" },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { profile } = await getPortfolioContent();

  return (
    <html suppressHydrationWarning lang="en" data-scroll-behavior="smooth">
      <body
        className={clsx("min-h-screen", fontSans.variable, fontDisplay.variable)}
      >
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <Providers>
          <a
            href="#main"
            className="primary-action sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60]"
          >
            Skip to content
          </a>
          <div className="flex min-h-screen flex-col">
            <Navbar resume={profile.resume} />
            <main id="main" className="flex-grow">
              {children}
            </main>
            <footer className="relative overflow-hidden border-t border-line">
              <SignalWave className="h-32 w-full" />
              <p className="section-container pb-8 text-sm text-muted">
                © {new Date().getFullYear()} {profile.name}
              </p>
            </footer>
          </div>
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
