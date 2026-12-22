"use client";

import { siteConfig } from "@/src/config/site";
import clsx from "clsx";
import { FileText, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "../../../public/logo.png";
import logoDark from "../../../public/logo1.png";
import ScrollProgress from "../animation/ScrollProgress";
import ThemeToggle from "./ThemeToggle";

export const Navbar = ({ resume }: { resume: string }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setActiveId(null);
    if (pathname !== "/") return;

    // A section is active while it crosses a line 30% down the screen.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }),
      { rootMargin: "-30% 0px -70% 0px" }
    );
    document
      .querySelectorAll("section[id]")
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  // Slide the highlight under the active link.
  useEffect(() => {
    const link = navRef.current?.querySelector<HTMLElement>("[aria-current]");
    if (link) setIndicator({ left: link.offsetLeft, width: link.offsetWidth });
  }, [activeId]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const hasActiveLink = siteConfig.navItems.some(({ id }) => id === activeId);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-lg">
      <div className="section-container flex h-[72px] items-center justify-between">
        <Link href="/" aria-label="Home">
          <Image
            src={logo}
            alt=""
            className="h-10 w-10 object-contain dark:hidden"
            priority
          />
          <Image
            src={logoDark}
            alt=""
            className="hidden h-10 w-10 object-contain dark:block"
            priority
          />
        </Link>

        <nav
          ref={navRef}
          aria-label="Main"
          className="relative hidden rounded-full border border-line bg-surface/60 p-1 lg:flex"
        >
          <span
            aria-hidden
            style={indicator}
            className={clsx(
              "absolute inset-y-1 rounded-full bg-fg transition-all duration-500 ease-out",
              !hasActiveLink && "opacity-0"
            )}
          />
          {siteConfig.navItems.map(({ id, label }) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={activeId === id ? "true" : undefined}
              className={clsx(
                "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                activeId === id ? "text-bg" : "text-muted hover:text-fg"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a
            href={resume}
            target="_blank"
            rel="noreferrer"
            className="secondary-action !h-11 !px-5"
          >
            <FileText className="h-4 w-4" />
            Resume
          </a>
          <button
            type="button"
            className="icon-link lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
      <ScrollProgress />

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full h-[calc(100dvh-73px)] overflow-y-auto bg-bg lg:hidden"
        >
          <div className="section-container flex flex-col py-8">
            {siteConfig.navItems.map(({ id, label }, index) => (
              <Link
                key={id}
                href={`/#${id}`}
                onClick={() => setIsMenuOpen(false)}
                style={{ "--delay": index * 60 } as React.CSSProperties}
                className="rise border-b border-line py-4 font-display text-3xl font-semibold"
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
