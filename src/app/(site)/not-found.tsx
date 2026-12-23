import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center sm:py-32">
      <h1 className="heading">Page not found</h1>
      <p className="mb-8 mt-4 text-body">
        This page doesn’t exist or has been moved.
      </p>
      <Link href="/" className="btn btn-solid">
        Back to home
      </Link>
    </div>
  );
}
