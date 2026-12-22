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
      <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-2xl border border-line sm:w-56">
        <Image
          src={blog.image}
          alt=""
          fill
          sizes="(min-width: 640px) 224px, 100vw"
          className="object-cover"
        />
      </div>
      <div>
        <p className="text-sm text-muted">
          {blog.category}
        </p>
        <Heading className="mt-1 font-display text-xl font-semibold">
          <Link
            href={`/blogs/${blog.slug}`}
            className="transition-colors hover:text-visual"
          >
            {blog.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
          {blog.overview}
        </p>
      </div>
    </article>
  );
};
