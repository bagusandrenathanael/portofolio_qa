import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ContactSection from "@/components/sections/ContactSection";
import Storybook from "@/components/storybook/Storybook";
import { getPortfolioContent } from "@/lib/portfolio-store";
import { getPublicContentRecords } from "@/lib/public-content-records";
import { buildStorybookBundle } from "@/lib/storybook-utils";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function Home() {
  const [cmsContent, cmsRecords] = await Promise.all([
    getPortfolioContent(),
    getPublicContentRecords(),
  ]);

  const {
    profile,
    education,
    skills,
    experiences,
    projects,
    chapters,
    chapterIndex,
  } = buildStorybookBundle(cmsContent, cmsRecords);

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#252525]">
      <Navbar name={profile.name} cvUrl={profile.cvUrl} />
      <main>
        <HeroSection profile={profile} />
        <AboutSection profile={profile} education={education} />
        <SkillsSection skills={skills} />
        <Storybook
          profile={profile}
          education={education}
          experiences={experiences}
          projects={projects}
          chapters={chapters}
          chapterIndex={chapterIndex}
        />
        <ContactSection profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
