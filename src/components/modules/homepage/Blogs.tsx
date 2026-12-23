import { TSectionProps } from "@/src/types";
import Link from "next/link";
import Section from "../../shared/Section";
import { BlogCard } from "../blogs/BlogCard";

const FEATURED_COUNT = 2;

export default function Blogs({ section, content }: TSectionProps) {
  const blogs = content.blog;

  return (
    <Section section={section}>
      <div className="cards grid gap-6 md:grid-cols-2">
        {blogs.slice(0, FEATURED_COUNT).map((blog, index) => (
          <BlogCard
            blog={blog}
            index={index}
            headingLevel="h3"
            key={blog._id}
          />
        ))}
      </div>
      {blogs.length > FEATURED_COUNT && (
        <Link href="/blogs" className="underline-link mt-10 inline-block">
          All posts ↗
        </Link>
      )}
    </Section>
  );
}
