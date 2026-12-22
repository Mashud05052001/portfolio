"use client";

import { siteConfig } from "@/src/config/site";
import logo from "../../../public/logo.png";
import logoDark from "../../../public/logo1.png";
import clsx from "clsx";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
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

  const links = siteConfig.navItems.map((item) => (
    <Link
      key={item.id}
      href={`/#${item.id}`}
      aria-current={activeId === item.id ? "true" : undefined}
      onClick={() => setIsMenuOpen(false)}
      className={clsx(
        "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:text-blue-700 dark:hover:text-blue-300",
        activeId === item.id
          ? "text-blue-700 dark:text-blue-300"
          : "text-slate-600 dark:text-slate-300"
      )}
    >
      {item.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="section-container flex h-16 items-center justify-between">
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

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden md:flex">
            {links}
          </nav>
          <ThemeToggle />
          <button
            type="button"
            className="icon-link md:hidden"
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

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="section-container flex flex-col border-t border-slate-200 py-3 dark:border-slate-800 md:hidden"
        >
          {links}
        </nav>
      )}
    </header>
  );
};
