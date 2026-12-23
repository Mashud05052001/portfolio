"use client";

import { cssVars } from "@/src/lib/motion";
import clsx from "clsx";
import { Download } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

type TProps = {
  name: string;
  items: { id: string; label: string }[];
  resume: string;
};

export const Navbar = ({ name, items, resume }: TProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isStuck, setIsStuck] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pill, setPill] = useState({ translate: "0px", width: 0 });
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsStuck(window.scrollY > 8);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveId(null);
    if (pathname !== "/") return;

    // A section is active while it crosses a line 45% down the screen.
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }),
      { rootMargin: "-45% 0px -55% 0px" },
    );
    document
      .querySelectorAll("section[id]")
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  // Slide the pill under the active link.
  useEffect(() => {
    const link = navRef.current?.querySelector<HTMLElement>("[aria-current]");
    if (link) {
      setPill({ translate: `${link.offsetLeft}px`, width: link.offsetWidth });
    }
  }, [activeId]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const hasActiveLink = items.some(({ id }) => id === activeId);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="topbar" data-stuck={isStuck} data-open={isMenuOpen}>
      <div className="wrap flex h-16 items-center justify-between gap-3 sm:gap-6">
        <Link
          href="/"
          aria-label="Home"
          onClick={closeMenu}
          className="brand flex items-center gap-3 whitespace-nowrap font-semibold tracking-tight"
        >
          <Logo className="h-6 w-auto" />
          <span className="hidden sm:inline">{name}</span>
        </Link>

        <div className="flex items-center gap-7">
          <nav
            ref={navRef}
            aria-label="Main"
            className="relative hidden rounded-full border border-line bg-surface p-1 min-[1180px]:flex"
          >
            <span
              aria-hidden
              style={{ ...pill, opacity: hasActiveLink ? 1 : undefined }}
              className="nav-pill"
            />
            {items.map(({ id, label }) => (
              <Link
                key={id}
                href={`/#${id}`}
                aria-current={activeId === id ? "true" : undefined}
                className={clsx(
                  "relative rounded-full px-[13px] py-[5px] text-[15px] transition-colors duration-200",
                  activeId === id ? "text-surface" : "text-body hover:text-fg",
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle className="icon-button" />
            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              style={cssVars({ nudge: "0, 2px" })}
              className="btn btn-solid btn-small"
            >
              Resume
              <Download className="h-[15px] w-[15px]" />
            </a>
            <button
              type="button"
              className="icon-button min-[1180px]:hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span
                className="burger-line"
                style={cssVars({ y: "-3.5px", turn: "45deg" })}
              />
              <span
                className="burger-line"
                style={cssVars({ y: "3.5px", turn: "-45deg" })}
              />
            </button>
          </div>
        </div>
      </div>
      <div aria-hidden className="progress" />

      {/* A click next to the menu closes it. Escape does the same. */}
      <div
        aria-hidden
        className="menu-shade min-[1180px]:hidden"
        onClick={closeMenu}
      />
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className="mobile-menu min-[1180px]:hidden"
      >
        <div className="wrap divide-y divide-line pb-6 pt-1">
          {items.map(({ id, label }, index) => (
            <Link
              key={id}
              href={`/#${id}`}
              onClick={closeMenu}
              style={cssVars({ i: index })}
              className={clsx(
                "flex items-baseline gap-3.5 py-3 text-[clamp(26px,7vw,36px)] font-semibold leading-tight tracking-tight hover:text-accent",
                activeId === id && "text-accent",
              )}
            >
              <span
                aria-hidden
                className="w-6 font-mono text-xs font-normal tracking-normal text-muted"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              {label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};
