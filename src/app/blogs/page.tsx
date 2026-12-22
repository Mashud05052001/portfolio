import { BlogCardForBlogsPage } from "@/src/components/modules/blogs/BlogCardForBlogsPage";
import MotionElement from "@/src/components/motionDiv/MotionElement";
import { getCollection } from "@/src/lib/api";
import { TBlog } from "@/src/types";
import { UndoDot } from "lucide-react";
import Link from "next/link";

export default async function Page() {
  const allBlogs = await getCollection<TBlog>("blog?sort=order");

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
              href={"/#blogs"}
              className="back-link w-fit"
            >
              <UndoDot size={30} />
              <p className="font-medium">Back to Portfolio</p>
            </Link>
            <h1 className="section-heading">All Blogs</h1>
          </div>
        </MotionElement>

        <div className="grid grid-cols-1 gap-6">
          {allBlogs.length ? (
            allBlogs.map((blog) => (
              <BlogCardForBlogsPage blog={blog} key={blog._id} />
            ))
          ) : (
            <p className="text-center text-gray-600 dark:text-gray-300">
              Blogs will be available soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
