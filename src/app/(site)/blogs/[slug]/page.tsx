import ArticlePage from "@/src/components/shared/ArticlePage";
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
    <ArticlePage
      back={{ href: "/blogs", text: "All posts" }}
      title={blog.title}
      lead={blog.overview}
      html={blog.description}
      picture={
        <div className="relative h-full overflow-hidden rounded-2xl border border-line">
          <Image
            src={blog.image}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 95vw"
            className="object-cover"
          />
        </div>
      }
    >
      <p className="eyebrow">{blog.category}</p>
    </ArticlePage>
  );
}
