"use client";

import CommonButton from "../components/shared/CommonButton";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[calc(100vh-113px)] items-center justify-center p-4">
      <div className="surface-card max-w-md p-8 text-center">
        <h2 className="mb-3 text-2xl font-bold text-slate-900 dark:text-white">
          Something went wrong!
        </h2>
        <p className="mb-6 text-slate-600 dark:text-slate-300">
          Please try loading this page again.
        </p>
        <CommonButton buttonText="Try again" onClick={() => reset()} />
      </div>
    </div>
  );
}
