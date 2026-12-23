"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { MouseEvent } from "react";
import { flushSync } from "react-dom";

export default function ThemeToggle({
  className = "icon-link",
}: {
  className?: string;
}) {
  const { resolvedTheme, setTheme } = useTheme();

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!("startViewTransition" in document) || reducedMotion) {
      setTheme(nextTheme);
      return;
    }

    // Reveal the new theme as a circle growing from the button.
    const box = event.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    document
      .startViewTransition(() => flushSync(() => setTheme(nextTheme)))
      .ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0 at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 700,
            easing: "cubic-bezier(0.7, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // The browser skipped the animation. The theme has still changed.
      });
  };

  return (
    <button
      type="button"
      className={className}
      aria-label="Switch between light and dark mode"
      onClick={toggle}
    >
      <Moon className="h-5 w-5 dark:hidden" />
      <Sun className="hidden h-5 w-5 dark:block" />
    </button>
  );
}
