import envConfig from "@/src/config/envConfig";
import backup from "@/src/data/backup.json";
import { TContent, TSectionId } from "@/src/types";
import { cache } from "react";

/** Clearing this tag makes the website load the content again. */
export const CONTENT_TAG = "content";

export const backupContent = backup as TContent;

const REVALIDATE_SECONDS = 120;
const REQUEST_TIMEOUT_MS = 8000;

const fetchContent = async (): Promise<TContent> => {
  if (!envConfig.baseAPI) throw new Error("NEXT_PUBLIC_BASE_API is not set");

  const secret = process.env.API_PROXY_SECRET;
  const response = await fetch(`${envConfig.baseAPI}/content`, {
    // Leaves the website itself out of the API's limit on requests.
    headers: secret ? { "x-proxy-secret": secret } : undefined,
    next: { revalidate: REVALIDATE_SECONDS, tags: [CONTENT_TAG] },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`The API responded ${response.status}`);

  const { data } = (await response.json()) as { data: TContent };
  if (!data.profile) throw new Error("The database has no content yet");
  return data;
};

let lastContent: TContent | undefined;

/** All content of the website. One page asks the API only once. */
export const getContent = cache(async (): Promise<TContent> => {
  try {
    lastContent = await fetchContent();
    return lastContent;
  } catch (error) {
    console.error("The API failed:", error);
    if (lastContent) return lastContent;

    // On the live website, an error makes Next.js keep the last good page,
    // which is newer than the backup.
    const isLive =
      process.env.NODE_ENV === "production" &&
      process.env.NEXT_PHASE !== "phase-production-build";
    if (isLive) throw error;

    console.error("Using the backup content instead.");
    return backupContent;
  }
});

/** The sections that show a list, and where that list is. */
const sectionLists = {
  research: "research",
  projects: "project",
  skills: "skill-group",
  experience: "experience",
  education: "education",
  awards: "award",
  leadership: "leadership",
  languages: "language",
  blogs: "blog",
} as const satisfies Partial<Record<TSectionId, keyof TContent>>;

/** Leaves out hidden sections and those with an empty list. */
export const getVisibleSections = (content: TContent) =>
  content.sections.filter(({ id, isVisible }) => {
    const list = sectionLists[id as keyof typeof sectionLists];
    return isVisible && (!list || content[list].length > 0);
  });

/** Hiding a section, or emptying its list, also hides its own pages. */
export const isSectionVisible = (content: TContent, id: TSectionId) =>
  getVisibleSections(content).some((section) => section.id === id);

/** The uploaded resume, or the PDF that comes with the website. */
export const getResumeUrl = ({ profile }: TContent) =>
  profile.resumeUpdatedAt
    ? `/api/profile/resume?v=${Date.parse(profile.resumeUpdatedAt)}`
    : "/resume.pdf";
