// All CV content shown on the site. Components read it through
// `src/lib/content.ts`, so only that file changes when the backend serves it.
import tuitionBdImage from "@/src/assets/tuitionbd.webp";
import profilePhoto from "@/src/assets/myPicture2.jpg";
import { TPortfolioContent, TProject } from "@/src/types";

const icon = (name: string) => `/icons/${name}.svg`;

export const portfolioContent: TPortfolioContent = {
  profile: {
    name: "Mashudur Rahman Mahi",
    headline: "Full Stack Developer & AI Researcher",
    builds: [
      "full stack web apps",
      "REST APIs",
      "deepfake detectors",
      "responsive interfaces",
    ],
    intro:
      "I design and build complete web applications with React, Next.js and Node.js, and research multimodal deep learning for detecting audio-visual deepfakes.",
    photo: profilePhoto,
    stats: [
      { value: "3.85", label: "CGPA out of 4.00, B.Sc. in CSE with distinction" },
      { value: "99.62%", label: "accuracy of my thesis model, TRICON-AV" },
      { value: "48th", label: "of 140+ teams at the SUST programming contest 2026" },
      { value: "6.5", label: "IELTS Academic band score, November 2026" },
    ],
    about: [
      "I completed my B.Sc. in Computer Science & Engineering at Sylhet Engineering College, graduating with distinction and a CGPA of 3.85 out of 4.00. I specialise in full stack development and take products from database and API design through to a responsive, deployed interface.",
      "I also do research in multimodal deep learning. My thesis, TRICON-AV, detects audio-visual deepfakes and has been accepted at ICCIT 2026.",
    ],
    email: "masudmahi0505@gmail.com",
    phone: "+8801643309139",
    location: "Sylhet, Bangladesh",
    github: "https://github.com/Mashud05052001",
    linkedin: "https://www.linkedin.com/in/mrmahi/",
    resume: "/resume.pdf",
    researchLead:
      "My thesis asks a simple question about a video: do the picture and the sound really belong together?",
    projectsLead:
      "Complete products, from the database to the interface. Open one to see how it works.",
    contactTitle: "Let’s build something real.",
    contactText:
      "I’m open to software engineering roles and research opportunities worldwide. Send me a message and I’ll get back to you.",
    highlights: [
      {
        icon: "frontend",
        title: "Frontend Development",
        description:
          "Responsive interfaces with React, Next.js, TypeScript and Tailwind CSS",
      },
      {
        icon: "backend",
        title: "Backend Development",
        description:
          "REST APIs with Node.js and Express.js on PostgreSQL and MongoDB",
      },
      {
        icon: "research",
        title: "AI Research",
        description:
          "Computer vision and audio deep learning models with PyTorch",
      },
    ],
  },

  education: [
    {
      _id: "bsc",
      order: 1,
      course: "B.Sc. in Computer Science & Engineering",
      institution: "Sylhet Engineering College",
      period: "2022 - 2026",
      result: "CGPA 3.85 / 4.00 (With Distinction)",
      details:
        "Thesis: TRICON-AV - Audio-Visual Deepfake Detection using multimodal deep learning (PyTorch)",
    },
    {
      _id: "hsc",
      order: 2,
      course: "Higher Secondary Certificate",
      institution: "Murari Chand College, Sylhet",
      period: "2020",
      result: "GPA 5.00 / 5.00",
      details: "Equivalent to grade 12",
    },
    {
      _id: "ssc",
      order: 3,
      course: "Secondary School Certificate",
      institution: "Sylhet Government Pilot High School",
      period: "2018",
      result: "GPA 5.00 / 5.00",
      details: "Equivalent to grade 10",
    },
  ],

  research: [
    {
      _id: "tricon-av",
      order: 1,
      label: "B.Sc. Thesis",
      title:
        "TRICON-AV: Tri-Level Consistency Modeling for Audio-Visual Deepfake Detection",
      venue:
        "29th International Conference on Computer and Information Technology (ICCIT 2026)",
      status: "Accepted, to appear in IEEE Xplore",
      period: "Apr 2026 - Nov 2026",
      points: [
        "Built a staged audio-visual deepfake detector using low-rank adapters on frozen CLIP ViT-L/14 and Whisper-Small encoders with lag-relative synchrony encoding.",
        "Evaluated on 3,174 unseen FakeAVCeleb v1.2 clips, with modality attribution verified through ablation.",
      ],
      metrics: [
        { value: "99.62%", label: "Accuracy" },
        { value: "99.95%", label: "ROC-AUC" },
        { value: "99.50%", label: "Modality attribution" },
      ],
      pipeline: {
        streams: [
          { signal: "visual", input: "Video", encoder: "CLIP ViT-L/14" },
          { signal: "audio", input: "Audio", encoder: "Whisper-Small" },
        ],
        encoderNote: "Frozen, with low-rank adapters",
        fusion: "Synchrony encoding",
        fusionNote: "Compares both signals across time lags",
        output: "Real or fake",
        outputNote: "and which signal was altered",
      },
      tech: ["PyTorch", "CLIP ViT-L/14", "Whisper-Small", "Low-rank adapters"],
    },
  ],

  skillGroups: [
    {
      _id: "languages",
      order: 1,
      title: "Programming Languages",
      skills: [
        { name: "C", image: icon("c") },
        { name: "C++", image: icon("cplusplus") },
        { name: "Python", image: icon("python") },
        { name: "Java", image: icon("java") },
        { name: "JavaScript", image: icon("javascript") },
        { name: "TypeScript", image: icon("typescript") },
      ],
    },
    {
      _id: "ai-ml",
      order: 2,
      title: "AI & Machine Learning",
      skills: [
        { name: "PyTorch", image: icon("pytorch") },
        { name: "CLIP ViT" },
        { name: "Whisper" },
        { name: "Deep Learning" },
        { name: "Computer Vision" },
        { name: "Audio Signal Processing" },
      ],
    },
    {
      _id: "frontend",
      order: 3,
      title: "Frontend",
      skills: [
        { name: "React", image: icon("react") },
        { name: "Next.js", image: icon("nextjs") },
        { name: "Redux", image: icon("redux") },
        { name: "Tailwind CSS", image: icon("tailwindcss") },
        { name: "Bootstrap", image: icon("bootstrap") },
        { name: "Ant Design", image: icon("antdesign") },
        { name: "HTML", image: icon("html5") },
        { name: "CSS", image: icon("css3") },
        { name: "Figma", image: icon("figma") },
      ],
    },
    {
      _id: "backend",
      order: 4,
      title: "Backend & APIs",
      skills: [
        { name: "Node.js", image: icon("nodejs") },
        { name: "Express.js", image: icon("express") },
        { name: "REST API Development" },
        { name: "Prisma", image: icon("prisma") },
        { name: "Firebase", image: icon("firebase") },
        { name: "Zod" },
      ],
    },
    {
      _id: "databases",
      order: 5,
      title: "Databases",
      skills: [
        { name: "PostgreSQL", image: icon("postgresql") },
        { name: "MongoDB", image: icon("mongodb") },
        { name: "Database Design" },
      ],
    },
    {
      _id: "tools",
      order: 6,
      title: "Libraries & Tools",
      skills: [
        { name: "NumPy", image: icon("numpy") },
        { name: "Pandas", image: icon("pandas") },
        { name: "Matplotlib", image: icon("matplotlib") },
        { name: "Seaborn" },
        { name: "Git", image: icon("git") },
        { name: "GitHub", image: icon("github") },
        { name: "GitHub Actions", image: icon("githubactions") },
        { name: "Docker", image: icon("docker") },
        { name: "Google Colab", image: icon("googlecolab") },
        { name: "Kaggle", image: icon("kaggle") },
      ],
    },
    {
      _id: "core-cs",
      order: 7,
      title: "Core CS",
      skills: [
        { name: "Data Structures & Algorithms" },
        { name: "OOP" },
        { name: "DBMS" },
      ],
    },
  ],

  leadership: [
    {
      _id: "research-club",
      order: 1,
      title: "Lab Coordinator, Executive Committee",
      organization: "CSE Research Club, Sylhet Engineering College",
      period: "2025 - 2026",
      description:
        "Managed laboratory operations, equipment readiness and technical resources supporting student research activities.",
    },
    {
      _id: "programming-club",
      order: 2,
      title: "Workshop Maintenance, Steering Committee",
      organization: "SEC Programming Club",
      period: "2025 - 2026",
      description:
        "Supported technical setup, session logistics and execution of club workshops.",
    },
  ],

  awards: [
    {
      _id: "sust-iupc-2026",
      order: 1,
      title: "Inter-University Programming Contest",
      organization: "SUST CSE Carnival 2026",
      period: "12 Jul 2026",
      highlight: "48th",
      description:
        "Ranked 48th among 140+ university teams with team SEC_Return_Zero.",
    },
    {
      _id: "sec-idea-2022",
      order: 2,
      title: "Intra-University Idea Presentation",
      organization: "SEC CSE Fest 2022",
      period: "24 Aug 2022",
      highlight: "7th",
      description:
        "Ranked 7th among 80+ participants and teams, pitching a technology solution to a panel of academic judges.",
    },
  ],

  languages: [
    { _id: "bn", order: 1, name: "Bengali", level: "Native" },
    {
      _id: "en",
      order: 2,
      name: "English",
      level: "B2 - IELTS Academic Band 6.5 (November 2026)",
    },
  ],
};

// Shown alongside the API's projects. An entry with the same `_id` as an API
// project replaces it, so delete an entry here once the backend has it.
export const localProjects: TProject[] = [
  {
    _id: "tuitionbd",
    order: 1,
    title: "TuitionBD",
    overview:
      "A two-sided tuition marketplace connecting families and tutors across Bangladesh through tuition posts, competitive bidding and tutor profiles.",
    description: `<h2>Features</h2>
<ul>
  <li><strong>Tuition posts</strong>: Guardians post the subject, schedule, location and budget they need.</li>
  <li><strong>Competitive bidding</strong>: Tutors browse open tuitions and send a bid with their rate and a message.</li>
  <li><strong>Tutor profiles</strong>: Guardians compare verified tutors, then shortlist, accept or decline bids.</li>
  <li><strong>Direct messaging</strong>: Both sides talk and get notifications inside the app.</li>
  <li><strong>Google sign-in</strong>: One login for both guardians and tutors.</li>
</ul>
<h2>How it is built</h2>
<p>A React and TypeScript frontend backed by a FastAPI service and a PostgreSQL database.</p>`,
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    image: tuitionBdImage,
    live: "https://tuitionbd-web.vercel.app/",
    githubClient: "https://github.com/Mashud05052001/Tution-Media-BD",
  },
  {
    _id: "676e69d132f0f2e07c7d4929",
    order: 2,
    title: "Plant Pals",
    overview:
      "A full stack gardening community platform with user profiles, post sharing, voting, commenting and follow functionality.",
    description: `<p><strong>Plant Pals</strong> is a social platform where gardening enthusiasts share their experiences, tips and expertise.</p>
<h2>Features</h2>
<ul>
  <li><strong>Community</strong>: User profiles, post sharing, voting, commenting and following.</li>
  <li><strong>Premium posts</strong>: Post promotion and subscription-based content, paid through the Aamarpay payment gateway.</li>
</ul>`,
    tech: ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
    image:
      "https://res.cloudinary.com/dcub9lrfu/image/upload/v1735289297/mashud%27s_portfolio/hqemws6c7j-1735289297107-file-Screenshot%202024-12-27%20144742.png",
    live: "https://plant-pals-client.vercel.app/",
    githubClient: "https://github.com/Mashud05052001/plant-pals-client",
    githubServer: "https://github.com/Mashud05052001/plant-pals-server",
  },
];
