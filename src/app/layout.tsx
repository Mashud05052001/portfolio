import "@/src/styles/globals.css";
import clsx from "clsx";
import { Metadata, Viewport } from "next";

import { Providers } from "./providers";

import { fontSans } from "@/src/config/fonts";
import { siteConfig } from "@/src/config/site";
import { Navbar } from "../components/shared/Navbar";
import ScrollToTop from "../components/shared/ScrollToTop";

const currentYear = new Date().getFullYear();

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en">
      <head />
      <body
        className={clsx(
          "min-h-screen bg-background font-sans antialiased text-slate-900",
          fontSans.variable,
          "dark:bg-slate-950 dark:text-slate-100 "
        )}
      >
        <Providers themeProps={{ attribute: "class", defaultTheme: "light" }}>
          <div className="relative flex flex-col min-h-screen">
            <Navbar />
            <main className="w-full flex-grow">{children}</main>
            <ScrollToTop />
            <footer className="border-t border-slate-200/80 bg-white/55 py-5 text-center text-sm text-slate-500 backdrop-blur dark:border-slate-800 dark:bg-slate-950/55 dark:text-slate-400">
              © {currentYear} All Rights Reserved to Mashudur Rahman
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
