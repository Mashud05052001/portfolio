import "@/src/styles/globals.css";
import { fontDisplay, fontSans } from "@/src/config/fonts";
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
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1020" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning lang="en" data-scroll-behavior="smooth">
      <body
        className={clsx(
          "min-h-screen",
          fontSans.variable,
          fontDisplay.variable,
        )}
      >
        <noscript>
          <style>
            {"[data-reveal]{opacity:1!important;transform:none!important}"}
          </style>
        </noscript>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
