import Link from "next/link";
import MotionElement from "../../motionDiv/MotionElement";
import CommonButton from "../CommonButton";

export const BlogCardSkeleton = () => {
  return (
    <MotionElement
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="surface-card animate-pulse overflow-hidden"
    >
      <div className="flex flex-col overflow-hidden sm:flex-row">
        {/* Image Skeleton */}
        <div className="h-48 w-full bg-gray-300 dark:bg-gray-700 sm:h-auto sm:w-2/5" />

        {/* Content Skeleton */}
        <div className="p-6 flex-1 flex flex-col justify-around">
          {/* Title Skeleton */}
          <div className="space-y-2">
            <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded w-3/4" />
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full" />
          </div>

          {/* Category Skeleton */}
          <div className="mt-4 space-y-1">
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2" />
          </div>

          {/* Link Skeleton */}
          <div className="flex items-center mt-4">
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-16" />
            <div className="h-5 w-5 bg-gray-300 dark:bg-gray-700 rounded-full ml-2" />
          </div>
        </div>
      </div>
    </MotionElement>
  );
};

const HomeBlogSkeleton = ({ length = 3 }: { length?: number }) => {
  return (
    <section className="site-section" id="blogs">
      <div className="section-container">
        <MotionElement
          as="h2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="section-heading mb-14 text-center"
        >
          My Blogs
        </MotionElement>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {Array.from({ length: length }).map((_, index) => (
            <BlogCardSkeleton key={index} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Link href="/blogs">
            <CommonButton buttonText="View All Blogs" className="" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeBlogSkeleton;
