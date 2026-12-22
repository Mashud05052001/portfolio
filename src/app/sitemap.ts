import { siteConfig } from "@/src/config/site";
import { getContent } from "@/src/lib/content";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { project, blog } = await getContent();
  const paths = [
    "",
    "/projects",
    "/blogs",
    ...project.map(({ slug }) => `/projects/${slug}`),
    ...blog.map(({ slug }) => `/blogs/${slug}`),
  ];

  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
