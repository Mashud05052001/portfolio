import { localProjects, portfolioContent } from "@/src/data/content";
import { getCollection, getItem } from "@/src/lib/api";
import { TBlog, TPortfolioContent, TProject } from "@/src/types";

// The API returns only 10 items unless a limit is given.
const LIST_QUERY = "sort=order&limit=100";

const byOrder = <T extends { order: number }>(items: T[]) =>
  [...items].sort((a, b) => a.order - b.order);

export async function getPortfolioContent(): Promise<TPortfolioContent> {
  const content = portfolioContent;

  return {
    ...content,
    education: byOrder(content.education),
    research: byOrder(content.research),
    skillGroups: byOrder(content.skillGroups),
    leadership: byOrder(content.leadership),
    awards: byOrder(content.awards),
    languages: byOrder(content.languages),
  };
}

export async function getProjects(): Promise<TProject[]> {
  const apiProjects =
    (await getCollection<TProject>(`project?${LIST_QUERY}`)) ?? [];
  const localIds = new Set(localProjects.map((project) => project._id));

  return byOrder([
    ...localProjects,
    ...apiProjects.filter((project) => !localIds.has(project._id)),
  ]);
}

export async function getProject(id: string): Promise<TProject | null> {
  const projects = await getProjects();

  return (
    projects.find((project) => project._id === id) ??
    getItem<TProject>(`project/${encodeURIComponent(id)}`)
  );
}

export async function getBlogs(): Promise<TBlog[] | null> {
  return getCollection<TBlog>(`blog?${LIST_QUERY}`);
}

export async function getBlog(id: string): Promise<TBlog | null> {
  const blogs = await getBlogs();

  return (
    blogs?.find((blog) => blog._id === id) ??
    getItem<TBlog>(`blog/${encodeURIComponent(id)}`)
  );
}
