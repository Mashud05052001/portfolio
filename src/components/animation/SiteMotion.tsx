"use client";

import { prefersReducedMotion } from "@/src/lib/motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const RIPPLE_EVERY_MS = 7000;
const RIPPLE_MS = 1700;
const MAX_LEAN_DEG = 5;

/** Marks what is on the screen. The movement itself is in site.css. */
const watchScroll = () => {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        const element = entry.target as HTMLElement;
        const top = entry.rootBounds?.top ?? 0;

        if (entry.isIntersecting) element.dataset.seen = "in";
        else if (entry.boundingClientRect.top < top)
          element.dataset.seen = "past";
        else delete element.dataset.seen;
      }),
    { rootMargin: "-9% 0px -10% 0px" },
  );
  document
    .querySelectorAll("[data-fx]")
    .forEach((element) => observer.observe(element));

  return () => observer.disconnect();
};

/** Stops endless movement where nobody can see it. */
const pauseOffScreen = () => {
  const observer = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting }) =>
      target.toggleAttribute("data-paused", !isIntersecting),
    ),
  );
  document
    .querySelectorAll("[data-loops]")
    .forEach((element) => observer.observe(element));

  return () => observer.disconnect();
};

/** Headings lean a little while the page scrolls fast. */
const leanWithScroll = () => {
  const elements = document.querySelectorAll<HTMLElement>("[data-lean]");
  let frame = 0;
  let lastY = window.scrollY;
  let lean = 0;

  const update = () => {
    const speed = (window.scrollY - lastY) * 0.09;
    lastY = window.scrollY;
    lean += (Math.max(-MAX_LEAN_DEG, Math.min(MAX_LEAN_DEG, speed)) - lean) / 5;
    if (Math.abs(lean) < 0.02) lean = 0;

    elements.forEach((element) => {
      element.style.transform = lean ? `skewY(${lean.toFixed(2)}deg)` : "";
    });
    frame = lean || speed ? requestAnimationFrame(update) : 0;
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
  };
};

/** Buttons pull towards the pointer. The hero follows it as well. */
const followPointer = () => {
  if (!window.matchMedia("(hover: hover)").matches) return () => {};

  const hero = document.querySelector<HTMLElement>(".hero");
  let button: HTMLElement | null = null;

  const letGo = () => {
    if (button) button.style.translate = "";
    button = null;
  };
  const onPointerMove = ({ target, clientX, clientY }: PointerEvent) => {
    const element = target instanceof Element ? target : null;
    const next = element?.closest<HTMLElement>(".btn, .icon-button") ?? null;
    if (next !== button) letGo();
    if (next) {
      const box = next.getBoundingClientRect();
      const x = (clientX - box.left - box.width / 2) * 0.28;
      const y = (clientY - box.top - box.height / 2) * 0.38;
      next.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      button = next;
    }

    if (hero && element && hero.contains(element)) {
      const box = hero.getBoundingClientRect();
      const x = clientX - box.left;
      const y = clientY - box.top;
      hero.style.setProperty("--x", `${Math.round(x)}px`);
      hero.style.setProperty("--y", `${Math.round(y)}px`);
      hero.style.setProperty("--px", (x / box.width - 0.5).toFixed(3));
      hero.style.setProperty("--py", (y / box.height - 0.5).toFixed(3));
    }
  };
  const onHeroLeave = () => {
    hero?.style.setProperty("--px", "0");
    hero?.style.setProperty("--py", "0");
  };

  document.addEventListener("pointermove", onPointerMove, { passive: true });
  hero?.addEventListener("pointerleave", onHeroLeave);
  return () => {
    letGo();
    document.removeEventListener("pointermove", onPointerMove);
    hero?.removeEventListener("pointerleave", onHeroLeave);
  };
};

/** Sends a small wave through the name from time to time. */
const rippleName = () => {
  const name = document.querySelector("[data-ripple]");
  let end: ReturnType<typeof setTimeout>;
  const timer = setInterval(() => {
    if (!name || document.hidden || window.scrollY > window.innerHeight) return;
    name.classList.add("ripple");
    end = setTimeout(() => name.classList.remove("ripple"), RIPPLE_MS);
  }, RIPPLE_EVERY_MS);

  return () => {
    clearInterval(timer);
    clearTimeout(end);
    name?.classList.remove("ripple");
  };
};

/** Starts the movement of a page. Without it, everything is simply visible. */
export default function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    document.documentElement.dataset.motion = "on";
    const stops = [
      watchScroll(),
      pauseOffScreen(),
      leanWithScroll(),
      followPointer(),
      rippleName(),
    ];

    return () => {
      stops.forEach((stop) => stop());
      delete document.documentElement.dataset.motion;
    };
  }, [pathname]);

  return null;
}
