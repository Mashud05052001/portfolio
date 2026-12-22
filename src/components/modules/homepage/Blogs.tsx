import { getCollection } from "@/src/lib/api";
import { TBlog, TClassName } from "@/src/types";
import Link from "next/link";
import MotionElement from "../../motionDiv/MotionElement";
import CommonButton from "../../shared/CommonButton";
import { BlogCard } from "../blogs/BlogCard";

export default async function Blogs({ className }: TClassName) {
  const allBlogs = await getCollection<TBlog>("blog?sort=order&limit=3");

  return (
    <section className={`site-section ${className}`} id="blogs">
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
          {allBlogs.length ? (
            allBlogs.map((blog, index) => (
              <BlogCard index={index} blog={blog} key={blog._id} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-600 dark:text-gray-300">
              Blogs will be available soon.
            </p>
          )}
        </div>
        <div className="mt-12 flex justify-center">
          <Link href="/blogs">
            <CommonButton buttonText="View All Blogs" className="" />
          </Link>
        </div>
      </div>
    </section>
  );
}
