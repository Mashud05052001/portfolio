import AboutMe from "@/src/components/modules/homepage/AboutMe";
import Awards from "@/src/components/modules/homepage/Awards";
import Blogs from "@/src/components/modules/homepage/Blogs";
import Contact from "@/src/components/modules/homepage/Contact";
import Designation from "@/src/components/modules/homepage/Designation";
import Education from "@/src/components/modules/homepage/Education";
import Experience from "@/src/components/modules/homepage/Experience";
import Languages from "@/src/components/modules/homepage/Languages";
import Leadership from "@/src/components/modules/homepage/Leadership";
import Projects from "@/src/components/modules/homepage/Projects";
import Research from "@/src/components/modules/homepage/Research";
import Skills from "@/src/components/modules/homepage/Skills";
import Stats from "@/src/components/modules/homepage/Stats";
import { siteConfig } from "@/src/config/site";
import { getContent, getVisibleSections } from "@/src/lib/content";
import { TSectionId, TSectionProps } from "@/src/types";
import { Metadata } from "next";
import { ComponentType } from "react";

/** Tells search engines the one main address of the homepage. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

const sectionComponents: Record<TSectionId, ComponentType<TSectionProps>> = {
  stats: Stats,
  "about-me": AboutMe,
  research: Research,
  projects: Projects,
  skills: Skills,
  experience: Experience,
  education: Education,
  awards: Awards,
  leadership: Leadership,
  languages: Languages,
  blogs: Blogs,
  "contact-me": Contact,
};

export default async function Page() {
  const content = await getContent();
  const { profile, education } = content;
  const personData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.headline,
    description: profile.intro,
    url: siteConfig.url,
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin].filter(Boolean),
    ...(education.length > 0 && {
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: education[0].institution,
      },
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personData).replace(/</g, "\\u003c"),
        }}
      />
      <Designation content={content} />
      {getVisibleSections(content).map((section) => {
        const Component = sectionComponents[section.id];
        return (
          <Component key={section.id} section={section} content={content} />
        );
      })}
    </>
  );
}
