import { getBlogs } from "@/src/lib/content";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Section from "../../shared/Section";
import { BlogCard } from "../blogs/BlogCard";

const FEATURED_COUNT = 2;

export default async function Blogs() {
  const blogs = await getBlogs();

  if (!blogs?.length) return null;

  return (
    <Section id="blogs" title="Writing">
      <div className="space-y-8">
        {blogs.slice(0, FEATURED_COUNT).map((blog) => (
          <BlogCard blog={blog} headingLevel="h3" key={blog._id} />
        ))}
      </div>
      {blogs.length > FEATURED_COUNT && (
        <Link href="/blogs" className="text-link mt-8">
          All posts <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </Section>
  );
}
