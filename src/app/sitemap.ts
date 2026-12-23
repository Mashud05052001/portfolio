import { siteConfig } from "@/src/config/site";
import { getContent, isSectionVisible } from "@/src/lib/content";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getContent();
  const getPages = (id: "projects" | "blogs", items: { slug: string }[]) =>
    isSectionVisible(content, id)
      ? [`/${id}`, ...items.map(({ slug }) => `/${id}/${slug}`)]
      : [];
  const paths = [
    "",
    ...getPages("projects", content.project),
    ...getPages("blogs", content.blog),
  ];

  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
