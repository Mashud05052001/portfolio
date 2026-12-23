import ProjectLinks from "@/src/components/modules/projects/ProjectLinks";
import ArticlePage from "@/src/components/shared/ArticlePage";
import BrowserWindow from "@/src/components/shared/BrowserWindow";
import TagList from "@/src/components/shared/TagList";
import { getContent, isSectionVisible } from "@/src/lib/content";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type TProps = {
  params: Promise<{ slug: string }>;
};

const findProject = async (params: TProps["params"]) => {
  const { slug } = await params;
  const content = await getContent();
  if (!isSectionVisible(content, "projects")) notFound();
  return content.project.find((item) => item.slug === slug) ?? notFound();
};

export async function generateStaticParams() {
  return (await getContent()).project.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: TProps): Promise<Metadata> {
  const { title, overview, image, slug } = await findProject(params);
  const url = `/projects/${slug}`;

  return {
    title,
    description: overview,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: overview,
      url,
      images: [image],
    },
  };
}

export default async function SingleProject({ params }: TProps) {
  const project = await findProject(params);

  return (
    <ArticlePage
      back={{ href: "/projects", text: "All projects" }}
      title={project.title}
      lead={project.overview}
      html={project.description}
      picture={
        <BrowserWindow
          url={project.live}
          image={project.image}
          alt={`${project.title} screenshot`}
          sizes="(min-width: 1024px) 70vw, 95vw"
          priority
        />
      }
    >
      <TagList tags={project.tech} className="mb-5" />
      <ProjectLinks project={project} />
    </ArticlePage>
  );
}
