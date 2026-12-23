import BackLink from "@/src/components/shared/BackLink";
import HtmlDescription from "@/src/components/shared/HtmlDescription";
import { getContent, isSectionVisible } from "@/src/lib/content";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

type TProps = {
  params: Promise<{ slug: string }>;
};

const findBlog = async (params: TProps["params"]) => {
  const { slug } = await params;
  const content = await getContent();
  if (!isSectionVisible(content, "blogs")) notFound();
  return content.blog.find((item) => item.slug === slug) ?? notFound();
};

export async function generateStaticParams() {
  return (await getContent()).blog.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: TProps): Promise<Metadata> {
  const { title, overview, image, slug } = await findBlog(params);
  const url = `/blogs/${slug}`;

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
  const blog = await findBlog(params);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <BackLink href="/blogs" text="All posts" />
      <p className="mb-2 text-sm text-muted">{blog.category}</p>
      <h1 className="page-heading">{blog.title}</h1>
      <p className="mt-4 text-lg leading-8 text-muted">{blog.overview}</p>
      <div className="relative my-8 aspect-video overflow-hidden rounded-2xl border border-line">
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
