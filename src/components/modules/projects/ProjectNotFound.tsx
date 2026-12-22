import { AlertTriangle } from "lucide-react";
import Link from "next/link";
import MotionElement from "../../motionDiv/MotionElement";

export default function ProjectNotFound() {
  return (
    <MotionElement
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex min-h-[calc(100vh-120px)] items-center justify-center px-4"
    >
      <div className="surface-card flex max-w-xl flex-col items-center gap-y-3 p-8 text-center">
        <AlertTriangle className="h-16 w-16 text-red-600" />
        <h1 className="text-2xl font-semibold text-red-600">
          Project not found
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          We couldn’t find the project you were looking for. Please check the
          URL or go back to the{" "}
          <Link
            href={"/projects"}
            className="font-medium text-blue-700 hover:text-blue-900 dark:text-blue-200"
          >
            projects page
          </Link>
        </p>
      </div>
    </MotionElement>
  );
}
