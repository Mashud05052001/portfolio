import { DASHBOARD_PATH } from "@/src/config/admin-forms";
import {
  getContent,
  getResumeUrl,
  getVisibleSections,
} from "@/src/lib/content";
import Link from "next/link";
import { ReactNode } from "react";
import Letters from "../animation/Letters";
import SignalWave from "../animation/SignalWave";
import SiteMotion from "../animation/SiteMotion";
import { Navbar } from "./Navbar";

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
        className="btn btn-solid sr-only focus:not-sr-only focus:!fixed focus:left-4 focus:top-2 focus:z-[60] focus:!px-5 focus:!py-3"
      >
        Skip to content
      </a>
      <div className="site flex min-h-screen flex-col [counter-reset:section]">
        <Navbar
          name={content.profile.name}
          items={navItems}
          resume={getResumeUrl(content)}
        />
        <main id="main" className="flex-grow">
          {children}
        </main>
        <footer className="overflow-hidden pt-10">
          <p aria-hidden className="wordmark wrap">
            <Letters text={content.profile.name} className="big-letter" />
          </p>
          <SignalWave className="h-32 w-full" />
          <div className="wrap">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-5 text-[13px] text-muted">
              <p className="font-mono">
                © {new Date().getFullYear()} {content.profile.name}
              </p>
              <Link
                href={DASHBOARD_PATH}
                prefetch={false}
                rel="nofollow"
                className="underline-link"
              >
                Admin panel
              </Link>
              <a href="#top" className="underline-link">
                Back to top ↑
              </a>
            </div>
          </div>
        </footer>
      </div>
      <SiteMotion />
    </>
  );
}
