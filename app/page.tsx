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
    sectionPages,
  } = buildStorybookBundle(cmsContent, cmsRecords);

  return (
    <Storybook
      profile={profile}
      education={education}
      skills={skills}
      experiences={experiences}
      projects={projects}
      chapters={chapters}
      chapterIndex={chapterIndex}
      sectionPages={sectionPages}
    />
  );
}
