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
      className="fixed bottom-6 right-6 z-40 hidden sm:flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:text-visual"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
