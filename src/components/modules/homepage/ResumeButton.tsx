"use client";
import { Download, Eye } from "lucide-react";
import MotionButton from "@/src/components/motionDiv/MotionButton";

const RESUME_PATH = "/resume.pdf";
const RESUME_FILE_NAME = "Mashudur-Rahman-Mahi-Resume.pdf";

export default function ResumeButton() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      {/* View Resume Button */}
      <MotionButton
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.01 }}
        className="primary-action w-full sm:w-52"
        onClick={() => {
          window.open(RESUME_PATH, "_blank", "noopener,noreferrer");
        }}
      >
        <div className="flex w-full items-center justify-center gap-2">
          <Eye className="w-5 h-5" />
          <span>View Resume</span>
        </div>
      </MotionButton>
      {/* Download Resume Button */}
      <MotionButton
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.01 }}
        className="secondary-action w-full sm:w-52"
        onClick={() => {
          const link = document.createElement("a");
          link.href = RESUME_PATH;
          link.download = RESUME_FILE_NAME;
          link.click();
        }}
      >
        <>
          <Download className="w-5 h-5" />
          Download Resume
        </>
      </MotionButton>
    </div>
  );
}
