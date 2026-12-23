import { BlogCard } from "@/src/components/modules/blogs/BlogCard";
import BackLink from "@/src/components/shared/BackLink";
import { getContent, isSectionVisible } from "@/src/lib/content";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const { sections } = await getContent();

  return {
    title: sections.find(({ id }) => id === "blogs")?.title,
    alternates: { canonical: "/blogs" },
  };
}

export default async function Page() {
  const content = await getContent();
  if (!isSectionVisible(content, "blogs")) notFound();

  const { blog: blogs, sections } = content;
  const title = sections.find(({ id }) => id === "blogs")?.title;

  return (
    <div className="section-container py-12 sm:py-16">
      <BackLink href="/#blogs" text="Home" />
      <h1 className="page-heading mb-10">{title}</h1>
      <div className="space-y-10">
        {blogs.map((blog) => (
          <BlogCard blog={blog} headingLevel="h2" key={blog._id} />
        ))}
      </div>
    </div>
  );
}
