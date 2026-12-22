/** The address of the dashboard. Its folder in `src/app` has the same name. */
export const DASHBOARD_PATH = "/add-info";

export type TValue =
  | string
  | boolean
  | string[]
  | TValues
  | TValues[]
  | null
  | undefined;
export type TValues = { [name: string]: TValue };

export type TField = {
  name: string;
  label: string;
  hint?: string;
  isOptional?: boolean;
} & (
  | {
      /** `lines` is a list of texts, written one per line. */
      type:
        | "text"
        | "email"
        | "url"
        | "textarea"
        | "lines"
        | "richtext"
        | "icon";
    }
  | { type: "select"; options: { value: string; label: string }[] }
  /** Fields that belong together and can be switched off as a whole. */
  | { type: "group"; switchLabel: string; fields: TField[] }
  /** Repeated fields. With `startItems`, there are always exactly those. */
  | {
      type: "list";
      itemLabel: string;
      fields: TField[];
      startItems?: TValues[];
    }
);

export type TFieldGroup = { title: string; fields: TField[] };

const valueWithLabel: TField[] = [
  {
    name: "value",
    label: "Value",
    type: "text",
    hint: "Such as 99.62% or 48th",
  },
  { name: "label", label: "Text under it", type: "text" },
];

export const profileForm: TFieldGroup[] = [
  {
    title: "Introduction",
    fields: [
      { name: "name", label: "Name", type: "text" },
      { name: "headline", label: "Headline", type: "text" },
      {
        name: "buildsLead",
        label: "Text before the changing phrases",
        type: "text",
        hint: "Such as “I build”",
      },
      {
        name: "builds",
        label: "Changing phrases",
        type: "lines",
        hint: "One per line. Keep them short, so they fit on a phone.",
      },
      { name: "intro", label: "Intro", type: "textarea" },
      {
        name: "workButton",
        label: "Text of the projects button",
        type: "text",
      },
      {
        name: "resumeButton",
        label: "Text of the resume button",
        type: "text",
      },
    ],
  },
  {
    title: "Numbers",
    fields: [
      {
        name: "stats",
        label: "Numbers under the introduction",
        type: "list",
        itemLabel: "Number",
        hint: "Three look best.",
        fields: valueWithLabel,
      },
    ],
  },
  {
    title: "About",
    fields: [
      {
        name: "about",
        label: "Paragraphs",
        type: "lines",
        hint: "Each line is one paragraph. The first one is shown large.",
      },
      {
        name: "highlights",
        label: "What you do",
        type: "list",
        itemLabel: "Highlight",
        fields: [
          {
            name: "icon",
            label: "Icon",
            type: "select",
            options: [
              { value: "frontend", label: "Code" },
              { value: "backend", label: "Terminal" },
              { value: "research", label: "Brain" },
            ],
          },
          { name: "title", label: "Title", type: "text" },
          { name: "description", label: "Description", type: "textarea" },
        ],
      },
    ],
  },
  {
    title: "Contact details",
    fields: [
      {
        name: "email",
        label: "Email",
        type: "email",
        hint: "Contact form messages are sent here.",
      },
      { name: "phone", label: "Phone", type: "text", isOptional: true },
      { name: "location", label: "Location", type: "text", isOptional: true },
      { name: "github", label: "GitHub link", type: "url", isOptional: true },
      {
        name: "linkedin",
        label: "LinkedIn link",
        type: "url",
        isOptional: true,
      },
    ],
  },
];

const period: TField = {
  name: "period",
  label: "Period",
  type: "text",
  hint: "Such as 2022 - 2026",
};

const activity: TField[] = [
  { name: "title", label: "Title", type: "text" },
  { name: "organization", label: "Organization", type: "text" },
  period,
  { name: "description", label: "Description", type: "textarea" },
];

type TContentForm = {
  /** The name in the menu. */
  plural: string;
  /** Used in "Add project". */
  singular: string;
  fields: TField[];
  /** The two fields that describe an item in the list. */
  titleField: string;
  detailField?: string;
  hasImage?: boolean;
  /** Where the website shows each item on its own page. */
  pagePath?: string;
};

/** Every kind of content, by its address in the API. */
export const contentForms: Record<string, TContentForm> = {
  project: {
    plural: "Projects",
    singular: "project",
    titleField: "title",
    detailField: "overview",
    hasImage: true,
    pagePath: "/projects",
    fields: [
      { name: "title", label: "Title", type: "text" },
      {
        name: "overview",
        label: "Overview",
        type: "textarea",
        hint: "One or two sentences, shown on the card.",
      },
      {
        name: "tech",
        label: "Technologies",
        type: "lines",
        hint: "One per line",
      },
      { name: "live", label: "Live link", type: "url" },
      { name: "githubClient", label: "GitHub link", type: "url" },
      {
        name: "githubServer",
        label: "GitHub link of the server",
        type: "url",
        isOptional: true,
        hint: "Only when the server has its own repository.",
      },
      { name: "description", label: "Description", type: "richtext" },
    ],
  },
  blog: {
    plural: "Writing",
    singular: "post",
    titleField: "title",
    detailField: "category",
    hasImage: true,
    pagePath: "/blogs",
    fields: [
      { name: "title", label: "Title", type: "text" },
      { name: "category", label: "Category", type: "text" },
      {
        name: "overview",
        label: "Overview",
        type: "textarea",
        hint: "One or two sentences, shown on the card.",
      },
      { name: "description", label: "Post", type: "richtext" },
    ],
  },
  research: {
    plural: "Research",
    singular: "research",
    titleField: "title",
    detailField: "label",
    fields: [
      {
        name: "label",
        label: "Kind",
        type: "text",
        hint: "Such as B.Sc. Thesis",
      },
      { name: "title", label: "Title", type: "text" },
      {
        name: "venue",
        label: "Conference or journal",
        type: "text",
        isOptional: true,
      },
      { name: "status", label: "Status", type: "text", isOptional: true },
      period,
      {
        name: "points",
        label: "Points",
        type: "lines",
        isOptional: true,
        hint: "One per line",
      },
      {
        name: "metrics",
        label: "Results",
        type: "list",
        itemLabel: "Result",
        fields: valueWithLabel,
      },
      {
        name: "tech",
        label: "Technologies",
        type: "lines",
        isOptional: true,
        hint: "One per line",
      },
      {
        name: "pipeline",
        label: "Model diagram",
        type: "group",
        switchLabel: "Show a diagram of the model",
        fields: [
          {
            name: "streams",
            label: "Inputs",
            type: "list",
            itemLabel: "Input",
            startItems: [
              { signal: "visual", input: "", encoder: "" },
              { signal: "audio", input: "", encoder: "" },
            ],
            fields: [
              {
                name: "signal",
                label: "Colour",
                type: "select",
                options: [
                  { value: "visual", label: "Amber" },
                  { value: "audio", label: "Teal" },
                ],
              },
              { name: "input", label: "Input", type: "text" },
              { name: "encoder", label: "Encoder", type: "text" },
            ],
          },
          {
            name: "encoderNote",
            label: "Text under both encoders",
            type: "text",
          },
          { name: "fusion", label: "Comparison step", type: "text" },
          {
            name: "fusionNote",
            label: "Text under the comparison",
            type: "text",
          },
          { name: "output", label: "Output", type: "text" },
          { name: "outputNote", label: "Text under the output", type: "text" },
        ],
      },
    ],
  },
  "skill-group": {
    plural: "Skills",
    singular: "skill group",
    titleField: "title",
    fields: [
      { name: "title", label: "Title", type: "text" },
      {
        name: "skills",
        label: "Skills",
        type: "list",
        itemLabel: "Skill",
        fields: [
          { name: "name", label: "Name", type: "text" },
          { name: "image", label: "Icon", type: "icon", isOptional: true },
        ],
      },
    ],
  },
  experience: {
    plural: "Experience",
    singular: "experience",
    titleField: "designation",
    detailField: "company",
    fields: [
      { name: "designation", label: "Job title", type: "text" },
      { name: "company", label: "Company", type: "text" },
      period,
      { name: "location", label: "Location", type: "text", isOptional: true },
      {
        name: "description",
        label: "Description",
        type: "textarea",
        isOptional: true,
      },
      {
        name: "technologies",
        label: "Technologies",
        type: "lines",
        isOptional: true,
        hint: "One per line",
      },
    ],
  },
  education: {
    plural: "Education",
    singular: "education",
    titleField: "course",
    detailField: "institution",
    fields: [
      { name: "course", label: "Course", type: "text" },
      { name: "institution", label: "Institution", type: "text" },
      period,
      { name: "result", label: "Result", type: "text", isOptional: true },
      { name: "details", label: "Details", type: "textarea", isOptional: true },
    ],
  },
  award: {
    plural: "Awards",
    singular: "award",
    titleField: "title",
    detailField: "organization",
    fields: [
      ...activity,
      {
        name: "highlight",
        label: "Large text",
        type: "text",
        isOptional: true,
        hint: "Such as your rank",
      },
    ],
  },
  leadership: {
    plural: "Leadership",
    singular: "role",
    titleField: "title",
    detailField: "organization",
    fields: activity,
  },
  language: {
    plural: "Languages",
    singular: "language",
    titleField: "name",
    detailField: "level",
    fields: [
      { name: "name", label: "Language", type: "text" },
      {
        name: "level",
        label: "Level",
        type: "text",
        hint: "Such as Native or IELTS 6.5",
      },
    ],
  },
};
