import { BlogCard } from "@/src/components/modules/blogs/BlogCard";
import BackLink from "@/src/components/shared/BackLink";
import { getBlogs } from "@/src/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  alternates: { canonical: "/blogs" },
};

export default async function Page() {
  const blogs = await getBlogs();

  return (
    <div className="section-container py-12 sm:py-16">
      <BackLink href="/#blogs" text="Home" />
      <h1 className="page-heading mb-10">Writing</h1>
      {blogs?.length ? (
        <div className="space-y-10">
          {blogs.map((blog) => (
            <BlogCard blog={blog} headingLevel="h2" key={blog._id} />
          ))}
        </div>
      ) : (
        <p className="text-slate-600 dark:text-slate-300">
          {blogs
            ? "No posts yet."
            : "Posts couldn’t be loaded right now. Please try again in a few minutes."}
        </p>
      )}
    </div>
  );
}
