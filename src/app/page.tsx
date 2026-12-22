import AboutMe from "../components/modules/homepage/AboutMe";
import Achievements from "../components/modules/homepage/Achievements";
import Blogs from "../components/modules/homepage/Blogs";
import Contact from "../components/modules/homepage/Contact";
import Designation from "../components/modules/homepage/Designation";
import Education from "../components/modules/homepage/Education";
import Projects from "../components/modules/homepage/Projects";
import Research from "../components/modules/homepage/Research";
import Skills from "../components/modules/homepage/Skills";
import Stats from "../components/modules/homepage/Stats";
import { siteConfig } from "../config/site";
import { getPortfolioContent } from "../lib/content";

export default async function Page() {
  const { profile, education } = await getPortfolioContent();
  const personData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.headline,
    description: profile.intro,
    url: siteConfig.url,
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education[0].institution,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personData).replace(/</g, "\\u003c"),
        }}
      />
      <Designation />
      <Stats />
      <AboutMe />
      <Research />
      <Projects />
      <Skills />
      <Education />
      <Achievements />
      <Blogs />
      <Contact />
    </>
  );
}
