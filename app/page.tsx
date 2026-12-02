import SplashScreen from "@/components/storybook/SplashScreen";
import Storybook from "@/components/storybook/Storybook";
import { buildStorybookBundle } from "@/lib/storybook-utils";

export default function Home() {
  const {
    profile,
    education,
    skills,
    hardSkills,
    softSkills,
    certifications,
    experiences,
    projects,
    showcases,
    chapters,
    chapterIndex,
    sectionPages,
  } = buildStorybookBundle();

  return (
    <>
      <SplashScreen />
      <Storybook
        profile={profile}
        education={education}
        skills={skills}
        hardSkills={hardSkills}
        softSkills={softSkills}
        certifications={certifications}
        experiences={experiences}
        projects={projects}
        showcases={showcases}
        chapters={chapters}
        chapterIndex={chapterIndex}
        sectionPages={sectionPages}
      />
    </>
  );
}
