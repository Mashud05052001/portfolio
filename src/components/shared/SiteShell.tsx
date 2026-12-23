import { DASHBOARD_PATH } from "@/src/config/admin-forms";
import {
  getContent,
  getResumeUrl,
  getVisibleSections,
} from "@/src/lib/content";
import Link from "next/link";
import { ReactNode } from "react";
import SignalWave from "../animation/SignalWave";
import { Navbar } from "./Navbar";
import ScrollToTop from "./ScrollToTop";

/** The menu and footer around every page except the dashboard. */
export default async function SiteShell({ children }: { children: ReactNode }) {
  const content = await getContent();
  const navItems = getVisibleSections(content)
    .filter(({ menuLabel }) => menuLabel)
    .map(({ id, menuLabel }) => ({ id, label: menuLabel }));

  return (
    <>
      <a
        href="#main"
        className="primary-action sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col">
        <Navbar items={navItems} resume={getResumeUrl(content)} />
        <main id="main" className="flex-grow">
          {children}
        </main>
        <footer className="relative overflow-hidden border-t border-line">
          <SignalWave className="h-32 w-full" />
          <div className="section-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-8 text-sm text-muted">
            <p>
              © {new Date().getFullYear()} {content.profile.name}
            </p>
            <Link
              href={DASHBOARD_PATH}
              prefetch={false}
              rel="nofollow"
              className="transition-colors hover:text-fg"
            >
              Admin panel
            </Link>
          </div>
        </footer>
      </div>
      <ScrollToTop />
    </>
  );
}
