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
    <div className="site wrap py-24 text-center sm:py-32">
      <h1 className="heading">Something went wrong</h1>
      <p className="mb-8 mt-4 text-body">
        This page couldn’t be loaded. Please try again.
      </p>
      <button type="button" className="btn btn-solid" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
