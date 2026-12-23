// The utility classes in globals.css have to win, so they come last.
import "@/src/styles/site.css";
import "@/src/styles/globals.css";
import { fontVariables } from "@/src/config/fonts";
import { siteConfig } from "@/src/config/site";
import clsx from "clsx";
import { Metadata, Viewport } from "next";
import { ReactNode } from "react";
import { Providers } from "./providers";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning lang="en" data-scroll-behavior="smooth">
      <body className={clsx("min-h-screen", fontVariables)}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
