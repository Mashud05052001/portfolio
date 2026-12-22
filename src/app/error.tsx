"use client";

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
    <div className="section-container py-24 text-center sm:py-32">
      <h1 className="page-heading">Something went wrong</h1>
      <p className="mb-8 mt-4 text-slate-600 dark:text-slate-300">
        This page couldn’t be loaded. Please try again.
      </p>
      <button type="button" className="primary-action" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
