import "@/src/styles/globals.css";
import { fontSans } from "@/src/config/fonts";
import { siteConfig } from "@/src/config/site";
import { getPortfolioContent } from "@/src/lib/content";
import clsx from "clsx";
import { Metadata, Viewport } from "next";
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
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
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
        className={clsx(
          "min-h-screen bg-white font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100",
          fontSans.variable
        )}
      >
        <Providers themeProps={{ attribute: "class", defaultTheme: "light" }}>
          <a
            href="#main"
            className="primary-action sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60]"
          >
            Skip to content
          </a>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main" className="flex-grow">
              {children}
            </main>
            <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
              © {new Date().getFullYear()} {profile.name}
            </footer>
          </div>
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}
