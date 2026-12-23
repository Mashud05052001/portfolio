"use client";

import { useEffect, useRef } from "react";

const LINES_PER_SIGNAL = 5;
const STEP_PX = 6;
/** About 30 pictures a second: smooth for a slow wave, and half the work. */
const FRAME_MS = 30;

/**
 * Two signals, "visual" and "audio", that start out of step on the left and
 * fall into sync towards the right. They swell around the pointer.
 */
export default function SignalWave({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastDraw = 0;
    let isVisible = false;
    let colors: string[] = [];
    let pointerX = -1000;
    let pointerTarget = -1000;

    const draw = (time: number) => {
      const t = time / 1000;
      pointerX += (pointerTarget - pointerX) * 0.16;
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1.5;

      colors.forEach((color, signal) => {
        for (let line = 0; line < LINES_PER_SIGNAL; line++) {
          context.strokeStyle = `rgb(${color} / ${0.75 - line * 0.14})`;
          context.beginPath();

          for (let x = 0; x <= width + STEP_PX; x += STEP_PX) {
            const u = x / width;
            const lag = (1 - Math.min(u * 1.15, 1)) * (signal ? 1.5 : -1.5);
            const swell = Math.exp(-(((x - pointerX) / 150) ** 2));
            const amplitude =
              height * (0.2 + 0.16 * Math.sin(u * 5 + t * 0.4) + 0.14 * swell);
            const wave =
              Math.sin(u * 9 - t * 0.9 + lag + line * 0.14) * 0.6 +
              Math.sin(u * 23 - t * 1.5 + lag * 1.6 + line * 0.2) * 0.28 +
              Math.sin(u * 51 - t * 2.2 + lag * 2) * 0.12;

            context.lineTo(x, height / 2 + wave * amplitude);
          }
          context.stroke();
        }
      });
    };

    const loop = (time: number) => {
      if (time - lastDraw >= FRAME_MS) {
        lastDraw = time;
        draw(time);
      }
      frame = requestAnimationFrame(loop);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      lastDraw = 0;
      if (reducedMotion.matches) draw(0);
      else if (isVisible) frame = requestAnimationFrame(loop);
    };
    const readColors = () => {
      const style = getComputedStyle(document.documentElement);
      colors = ["--visual", "--audio"].map((name) =>
        style.getPropertyValue(name).trim()
      );
      update();
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse") pointerTarget = event.clientX;
    };

    const resizeObserver = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      update();
    });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      update();
    });
    const themeObserver = new MutationObserver(readColors);

    readColors();
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    themeObserver.observe(document.documentElement, {
      attributeFilter: ["class"],
    });
    reducedMotion.addEventListener("change", update);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
      reducedMotion.removeEventListener("change", update);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
