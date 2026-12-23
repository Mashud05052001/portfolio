import { cssVars } from "@/src/lib/motion";
import { TBlog } from "@/src/types";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const COLUMNS = 2;

type TProps = {
  blog: TBlog;
  index: number;
  headingLevel: "h2" | "h3";
};

export const BlogCard = ({ blog, index, headingLevel: Heading }: TProps) => {
  return (
    <article
      data-fx="card"
      style={cssVars({ i: index % COLUMNS })}
      className="card is-link"
    >
      <div className="relative aspect-video overflow-hidden border-b border-line">
        <Image
          src={blog.image}
          alt=""
          fill
          sizes="(min-width: 768px) 45vw, 90vw"
          className="zoom object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6 sm:px-[26px]">
        <p className="flex items-center justify-between font-mono text-[13px] text-muted">
          {blog.category}
          <ArrowUpRight
            aria-hidden
            className="card-arrow h-5 w-5 flex-none text-fg"
          />
        </p>
        <Heading className="text-balance text-xl font-semibold leading-snug">
          <Link
            href={`/blogs/${blog.slug}`}
            className="after:absolute after:inset-0 after:rounded-2xl"
          >
            {blog.title}
          </Link>
        </Heading>
        <p className="text-[15px] leading-relaxed text-body">{blog.overview}</p>
      </div>
    </article>
  );
};
