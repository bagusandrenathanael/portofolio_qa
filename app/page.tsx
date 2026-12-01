import Storybook from "@/components/storybook/Storybook";
import { buildStorybookBundle } from "@/lib/storybook-utils";

export default function Home() {
  const {
    profile,
    education,
    skills,
    experiences,
    projects,
    showcases,
    chapters,
    chapterIndex,
    sectionPages,
  } = buildStorybookBundle();

  return (
    <Storybook
      profile={profile}
      education={education}
      skills={skills}
      experiences={experiences}
      projects={projects}
      showcases={showcases}
      chapters={chapters}
      chapterIndex={chapterIndex}
      sectionPages={sectionPages}
    />
  );
}
