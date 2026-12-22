import { StaticImageData } from "next/image";
import { ReactNode, SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export type TChildrenProps = {
  children: ReactNode;
  className?: string;
};

export type TClassName = {
  className?: string;
};

export type TProfile = {
  name: string;
  headline: string;
  /** Finishes the sentence "I build ..." */
  builds: string[];
  intro: string;
  stats: { value: string; label: string }[];
  photo: string | StaticImageData;
  about: string[];
  highlights: {
    icon: "frontend" | "backend" | "research";
    title: string;
    description: string;
  }[];
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  resume: string;
  researchLead: string;
  projectsLead: string;
  contactTitle: string;
  contactText: string;
};

export type TSkillGroup = {
  _id: string;
  order: number;
  title: string;
  skills: { name: string; image?: string }[];
};

export type TResearch = {
  _id: string;
  order: number;
  label: string;
  title: string;
  venue: string;
  status: string;
  period: string;
  points: string[];
  metrics: { value: string; label: string }[];
  /** Two input streams that are encoded, compared and judged. */
  pipeline?: {
    streams: { signal: "visual" | "audio"; input: string; encoder: string }[];
    encoderNote: string;
    fusion: string;
    fusionNote: string;
    output: string;
    outputNote: string;
  };
  tech: string[];
};

export type TActivity = {
  _id: string;
  order: number;
  title: string;
  organization: string;
  period: string;
  description: string;
  /** Shown large, such as a rank. */
  highlight?: string;
};

export type TLanguage = {
  _id: string;
  order: number;
  name: string;
  level: string;
};

export type TProject = {
  _id: string;
  order: number;
  title: string;
  overview: string;
  description: string;
  tech: string[];
  image: string | StaticImageData;
  live: string;
  githubClient: string;
  githubServer?: string;
};

export type TBlog = {
  _id: string;
  order: number;
  title: string;
  category: string;
  overview: string;
  description: string;
  image: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TMetaData = {
  limit: number;
  page: number;
  skip: number;
  totalData: number;
  totalPage: number;
};

export type TReturnWithMetaData<T> = {
  success: boolean;
  message: string;
  data: {
    data: T;
    meta: TMetaData;
  };
};

export type TReturnData<T> = {
  success: boolean;
  message: string;
  data: T;
};

export type TEducation = {
  _id: string;
  order: number;
  course: string;
  institution: string;
  period: string;
  result?: string;
  details?: string;
};

export type TPortfolioContent = {
  profile: TProfile;
  education: TEducation[];
  research: TResearch[];
  skillGroups: TSkillGroup[];
  leadership: TActivity[];
  awards: TActivity[];
  languages: TLanguage[];
};

export type TExperience = {
  _id: string;
  order: number;
  company: string;
  designation: string;
  description?: string;
  location?: string;
  technologies?: string[];
  startDate: string;
  endDate?: string | null;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};
