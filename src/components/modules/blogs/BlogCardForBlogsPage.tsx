import { TBlog } from "@/src/types";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import MotionElement from "../../motionDiv/MotionElement";

type TProps = {
  blog: TBlog;
  index?: number;
};

export const BlogCardForBlogsPage = ({ blog }: TProps) => {
  return (
    <MotionElement
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="surface-card surface-card-hover overflow-hidden"
    >
      <div className="flex flex-col overflow-hidden p-2 md:flex-row">
        <div className="h-56 w-full overflow-hidden rounded-md md:h-auto md:w-1/3">
          <Image
            src={blog?.image}
            alt={blog?.title}
            width={1000}
            height={1000}
            className="h-full w-full rounded-md object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <h3 className="mb-3 font-semibold text-slate-900 duration-100 dark:text-white sm:text-xl">
              {blog?.title}
            </h3>
            <p className="mb-4 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
              {blog?.overview}
            </p>
            <p className="mb-4 line-clamp-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              <span className="mr-2 dark:text-slate-300">Category :</span>
              <strong>{blog?.category}</strong>
            </p>
          </div>
          <Link
            className="flex items-center font-medium text-blue-700 hover:text-blue-900 dark:text-blue-200 dark:hover:text-blue-100"
            href={`/blogs/${blog?._id}`}
          >
            <span className="mr-2 text-sm sm:text-base">Read more</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </MotionElement>
  );
};
