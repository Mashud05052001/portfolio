import Link from "next/link";
import { MoveLeft, ShoppingBag } from "lucide-react";
import CommonButton from "../components/shared/CommonButton";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-113px)] items-center justify-center p-4">
      <div className="surface-card w-full max-w-md p-8 text-center">
        {/* Animated 404 Icon */}
        <div className="relative mx-auto mb-8 h-32 w-32">
          <div className="absolute inset-0 animate-ping rounded-full bg-blue-100 opacity-75 dark:bg-blue-400/20" />
          <div className="relative flex h-full w-full items-center justify-center rounded-full bg-white shadow-lg dark:bg-slate-900">
            <ShoppingBag className="h-16 w-16 text-blue-600 dark:text-blue-200" />
          </div>
        </div>

        {/* Error Message */}
        <h1 className="mb-4 animate-fade-in text-7xl font-bold text-slate-900 dark:text-white">
          404
        </h1>
        <h2 className="mb-4 text-2xl font-semibold text-slate-800 dark:text-slate-100">
          Oops! Page Not Found
        </h2>
        <p className="mx-auto mb-8 max-w-sm text-slate-600 dark:text-slate-300">
          We couldn&apos;t find what you&apos;re looking for. The page you
          requested might have been removed or doesn&apos;t exist.
        </p>

        {/* Back to Home Button */}
        <Link href="/" className="flex justify-center">
          <CommonButton
            buttonText={
              <div className="flex items-center justify-center">
                <MoveLeft className="mr-2 h-5 w-5 transform transition-transform duration-200 group-hover:-translate-x-1" />
                <span>Back to Home</span>
              </div>
            }
          />
        </Link>

        {/* Decorative Elements */}
        <div className="mt-12 flex justify-center space-x-3">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
            className="h-2 w-2 animate-bounce rounded-full bg-blue-600"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
