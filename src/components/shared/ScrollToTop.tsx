"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > 600);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0 })}
      className="surface-card fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center text-slate-700 transition-colors hover:text-blue-700 dark:text-slate-200 dark:hover:text-blue-300"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
