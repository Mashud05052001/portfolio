import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-container py-24 text-center sm:py-32">
      <h1 className="page-heading">Page not found</h1>
      <p className="mb-8 mt-4 text-slate-600 dark:text-slate-300">
        This page doesn’t exist or has been moved.
      </p>
      <Link href="/" className="primary-action">
        Back to home
      </Link>
    </div>
  );
}
