import MotionElement from "@/src/components/motionDiv/MotionElement";
import { UndoDot } from "lucide-react";
import Link from "next/link";

const Loading = () => {
  return (
    <section className="site-section">
      <div className="section-container">
        <MotionElement
          as="h2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href={"/#projects"}
              className="back-link w-fit"
            >
              <UndoDot size={30} />
              <p className="font-medium">Back to Portfolio</p>
            </Link>
            <h1 className="section-heading">All Projects</h1>
          </div>
        </MotionElement>

        <div className="grid grid-cols-1 gap-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <MotionElement
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="surface-card animate-pulse overflow-hidden"
              key={index}
            >
              <div className="flex flex-col overflow-hidden p-2 md:flex-row">
                {/* Image Skeleton */}
                <div className="h-56 w-full rounded-md bg-gray-300 dark:bg-gray-700 md:h-auto md:w-1/3" />

                {/* Content Skeleton */}
                <div className="p-6 flex-1 flex flex-col justify-around">
                  <div>
                    {/* Title Skeleton */}
                    <div className="h-5 w-2/3 bg-gray-300 dark:bg-gray-700 rounded mb-3" />

                    {/* Overview Skeleton */}
                    <div className="space-y-2 mb-4">
                      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full" />
                      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6" />
                    </div>

                    {/* Category Skeleton */}
                    <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2 mb-4" />
                  </div>

                  {/* Link Skeleton */}
                  <div className="flex items-center gap-2">
                    <div className="h-5 w-20 bg-gray-300 dark:bg-gray-700 rounded" />
                    <div className="h-5 w-5 text-gray-300 dark:text-gray-700" />
                  </div>
                </div>
              </div>
            </MotionElement>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Loading;
