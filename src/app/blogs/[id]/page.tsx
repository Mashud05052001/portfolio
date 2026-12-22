import BackLink from "@/src/components/shared/BackLink";
import HtmlDescription from "@/src/components/shared/HtmlDescription";
import { getBlog, getBlogs } from "@/src/lib/content";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

type TProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return ((await getBlogs()) ?? []).map(({ _id }) => ({ id: _id }));
}

export async function generateMetadata({ params }: TProps): Promise<Metadata> {
  const blog = await getBlog((await params).id);
  if (!blog) notFound();

  const { title, overview, image, _id } = blog;
  const url = `/blogs/${_id}`;

  return {
    title,
    description: overview,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description: overview,
      url,
      images: [image],
    },
  };
}

export default async function SingleBlog({ params }: TProps) {
  const blog = await getBlog((await params).id);
  if (!blog) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <BackLink href="/blogs" text="All posts" />
      <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
        {blog.category}
      </p>
      <h1 className="page-heading">{blog.title}</h1>
      <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
        {blog.overview}
      </p>
      <div className="relative my-8 aspect-video overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
        <Image
          src={blog.image}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 720px, 100vw"
          className="object-cover"
        />
      </div>
      <HtmlDescription description={blog.description} />
    </article>
  );
}
