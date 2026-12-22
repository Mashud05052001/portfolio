"use client";

import { siteConfig } from "@/src/config/site";
import MotionElement from "../../motionDiv/MotionElement";
import { Github, Linkedin } from "lucide-react";

export default function ContactButtons() {
  return (
    <div className="flex items-center justify-center gap-4">
      <MotionElement
        as="button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="rounded-md bg-slate-900 p-3 text-white shadow-sm shadow-slate-300 transition duration-200 hover:bg-slate-700 dark:bg-slate-800 dark:shadow-black/20 dark:hover:bg-slate-700"
        aria-label="Open GitHub profile"
        type="button"
        onClick={() => {
          window.open(siteConfig.links.github, "_blank", "noopener,noreferrer");
        }}
      >
        <Github size={28} />
      </MotionElement>

      <MotionElement
        as="button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.1 }}
        className="rounded-md bg-blue-600 p-3 text-white shadow-sm shadow-blue-500/25 transition duration-200 hover:bg-blue-500"
        aria-label="Open LinkedIn profile"
        type="button"
        onClick={() => {
          window.open(
            siteConfig.links.linkedIn,
            "_blank",
            "noopener,noreferrer"
          );
        }}
      >
        <Linkedin size={28} />
      </MotionElement>
    </div>
  );
}
