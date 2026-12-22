export type TValueWithLabel = { value: string; label: string };

export type TProfile = {
  name: string;
  headline: string;
  /** "I build", followed by one of the phrases in `builds`. */
  buildsLead: string;
  builds: string[];
  intro: string;
  workButton: string;
  resumeButton: string;
  stats: TValueWithLabel[];
  about: string[];
  highlights: {
    icon: "frontend" | "backend" | "research";
    title: string;
    description: string;
  }[];
  email: string;
  phone?: string;
  location?: string;
  github?: string;
  linkedin?: string;
  photo?: string;
  /** Set once a resume is uploaded in the dashboard. */
  resumeUpdatedAt?: string;
};

export type TSectionId =
  | "stats"
  | "about-me"
  | "research"
  | "projects"
  | "skills"
  | "experience"
  | "education"
  | "awards"
  | "leadership"
  | "languages"
  | "blogs"
  | "contact-me";

export type TSection = {
  id: TSectionId;
  title: string;
  /** Empty when the section is not in the menu. */
  menuLabel: string;
  lead: string;
  isVisible: boolean;
};

export type TProject = {
  _id: string;
  slug: string;
  title: string;
  overview: string;
  description: string;
  tech: string[];
  image: string;
  live: string;
  githubClient: string;
  githubServer?: string;
};

export type TBlog = {
  _id: string;
  slug: string;
  title: string;
  category: string;
  overview: string;
  description: string;
  image: string;
};

/** Two input streams that are encoded, compared and judged. */
export type TPipeline = {
  streams: { signal: "visual" | "audio"; input: string; encoder: string }[];
  encoderNote: string;
  fusion: string;
  fusionNote: string;
  output: string;
  outputNote: string;
};

export type TResearch = {
  _id: string;
  label: string;
  title: string;
  venue?: string;
  status?: string;
  period: string;
  points: string[];
  metrics: TValueWithLabel[];
  pipeline?: TPipeline | null;
  tech: string[];
};

export type TSkillGroup = {
  _id: string;
  title: string;
  skills: { name: string; image?: string }[];
};

export type TEducation = {
  _id: string;
  course: string;
  institution: string;
  period: string;
  result?: string;
  details?: string;
};

export type TExperience = {
  _id: string;
  designation: string;
  company: string;
  period: string;
  location?: string;
  description?: string;
  technologies?: string[];
};

export type TActivity = {
  _id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  /** Shown large, such as a rank. */
  highlight?: string;
};

export type TLanguage = {
  _id: string;
  name: string;
  level: string;
};

/** Everything the website shows, as the API sends it. */
export type TContent = {
  profile: TProfile;
  sections: TSection[];
  project: TProject[];
  blog: TBlog[];
  research: TResearch[];
  "skill-group": TSkillGroup[];
  education: TEducation[];
  experience: TExperience[];
  award: TActivity[];
  leadership: TActivity[];
  language: TLanguage[];
};

/** What every homepage section receives. */
export type TSectionProps = {
  section: TSection;
  content: TContent;
};
