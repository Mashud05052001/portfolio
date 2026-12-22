import BlogNotFound from "@/src/components/modules/blogs/BlogNotFound";
import MotionElement from "@/src/components/motionDiv/MotionElement";
import HtmlDescription from "@/src/components/shared/HtmlDescription";
import { getItem } from "@/src/lib/api";
import { TBlog } from "@/src/types";
import { UndoDot } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type SingleBlogProps = {
  params: Promise<{ id: string }>;
};

export default async function SingleBlog({ params }: SingleBlogProps) {
  const { id: blogId } = await params;
  const blogData = await getItem<TBlog>(`blog/${blogId}`);

  if (!blogData) {
    return <BlogNotFound />;
  }

  return (
    <div className="section-container py-10">
      {/* Image Section */}
      <div className="relative mb-8 h-72 w-full overflow-hidden rounded-lg shadow-xl shadow-slate-300/50 dark:shadow-black/30 md:h-96">
        <Image
          src={blogData.image}
          alt={blogData.title}
          fill
          sizes="(min-width: 768px) 896px, 100vw"
          className="h-full w-full object-cover"
        />
        {/* Title and Category */}
        <div className="absolute inset-0 bg-slate-950/60 px-4 text-center text-white">
          <div className="absolute bottom-8 left-4 right-4 text-start sm:left-8 sm:right-8">
            <h1 className="text-3xl font-bold md:text-4xl">
              {blogData?.title}
            </h1>
            <p className="mt-3 inline-block rounded-full bg-blue-600 px-4 py-1 text-sm md:text-base">
              {blogData?.category}
            </p>
          </div>
        </div>

        <MotionElement
          as="h2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="absolute top-4 left-4"
        >
          <div className="relative">
            <Link
              href={"/blogs"}
              className="absolute -top-0.5 flex items-center gap-x-2 rounded-md bg-white/90 px-3 py-2 text-slate-800 shadow-sm backdrop-blur hover:text-blue-700"
            >
              <UndoDot size={30} />
              Back
            </Link>
          </div>
        </MotionElement>
      </div>

      {/* Content Section */}
      <section className="mt-8">
        {/* Overview */}
        <div className="surface-card mb-6 p-5 text-base leading-8 text-slate-700 dark:text-slate-300 sm:text-lg">
          Overview:
          <strong className="pl-2">{blogData?.overview}</strong>
        </div>

        {/* Description */}
        <div className="surface-card p-5 sm:p-8">
          <HtmlDescription description={blogData?.description} />
        </div>
      </section>
    </div>
  );
}
