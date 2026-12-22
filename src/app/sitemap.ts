import { siteConfig } from "@/src/config/site";
import { getBlogs, getProjects } from "@/src/lib/content";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, blogs] = await Promise.all([getProjects(), getBlogs()]);
  const paths = [
    "",
    "/projects",
    "/blogs",
    ...projects.map(({ _id }) => `/projects/${_id}`),
    ...(blogs ?? []).map(({ _id }) => `/blogs/${_id}`),
  ];

  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
