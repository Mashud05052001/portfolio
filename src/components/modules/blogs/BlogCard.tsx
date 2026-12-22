import { TBlog } from "@/src/types";
import Image from "next/image";
import Link from "next/link";

type TProps = {
  blog: TBlog;
  headingLevel: "h2" | "h3";
};

export const BlogCard = ({ blog, headingLevel: Heading }: TProps) => {
  return (
    <article className="flex flex-col gap-5 sm:flex-row">
      <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 sm:w-56">
        <Image
          src={blog.image}
          alt=""
          fill
          sizes="(min-width: 640px) 224px, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {blog.category}
        </p>
        <Heading className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
          <Link
            href={`/blogs/${blog._id}`}
            className="hover:text-blue-700 dark:hover:text-blue-300"
          >
            {blog.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          {blog.overview}
        </p>
      </div>
    </article>
  );
};
