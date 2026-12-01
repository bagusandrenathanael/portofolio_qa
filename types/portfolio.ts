export interface Profile {
  name: string;
  professionalTitle: string;
  headline: string;
  introduction: string;
  aboutSummary: string;
  careerBackground: string;
  expertiseFocus: string[];
  professionalInterests: string[];
  profileImage: string;
  heroCharacterImage: string;
  contactCharacterImage: string;
  email: string;
  linkedin: string;
  github: string;
  whatsapp?: string;
  location: string;
  openToWork?: boolean;
  cvUrl: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  graduationYear: string;
  period: string;
  description: string;
  highlights: string[];
  transitionStory: string;
  logo?: string;
  characterImage: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export type HardSkillCategoryId =
  | "automation-testing"
  | "api-testing"
  | "performance-testing"
  | "programming"
  | "web-backend"
  | "database"
  | "workflow";

export type HardSkillFallbackIcon =
  | "bot"
  | "network"
  | "database"
  | "refresh"
  | "smartphone";

export interface HardSkillItem {
  id: string;
  name: string;
  categoryId: HardSkillCategoryId;
  categoryLabel: string;
  logoSrc?: string;
  fallbackIcon?: HardSkillFallbackIcon;
  description: string;
  workExample: string;
  relatedProjects: string[];
}

export type SoftSkillIconKey =
  | "brain"
  | "lightbulb"
  | "search-check"
  | "messages"
  | "users"
  | "clock"
  | "refresh-cw";

export interface SoftSkillItem {
  id: string;
  name: string;
  icon: SoftSkillIconKey;
  description: string;
  workExample: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  url: string;
  logo?: string;
}

export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
}

export type CharacterPose =
  | "introducing"
  | "pointing"
  | "explaining"
  | "thinking"
  | "working"
  | "success";

export interface CharacterAsset {
  pose: CharacterPose;
  label: string;
  src: string;
  alt: string;
}

export interface ToolUsage {
  name: string;
  usage: string;
  category: "automation" | "api" | "performance" | "database" | "tracking" | "testing" | "infra";
}

export interface ExternalLink {
  label: string;
  url: string;
  note?: string;
}

export interface Experience {
  id: string;
  company: string;
  companyLogo?: string;
  position: string;
  startDate: string;
  endDate: string;
  periodLabel: string;
  periodConfirmationNote?: string;
  location: string;
  companyIntro: string;
  description: string;
  responsibilities: string[];
  tools: string[];
  projectIds: string[];
  images: MediaAsset[];
  learnings: string[];
  characterImage: string;
  presenterPose?: CharacterPose;
  presenterSpeech?: string;
}

export interface Project {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  category: string;
  overview: string;
  businessProblem: string;
  objectives: string[];
  scope: string[];
  modules: string[];
  methodology: string[];
  positiveScenarios: string[];
  negativeScenarios: string[];
  tools: string[];
  images: MediaAsset[];
  results: string;
  defectsFound?: string;
  improvements: string;
  learnings: string;
  characterImage: string;
  qaCharacterImage: string;
  demoUrl?: string;
  repoUrl?: string;
}

export type ProjectShowcaseKind =
  | "pgi-public-web"
  | "pgi-gaol-mobile"
  | "pgi-internal-qa"
  | "pgi-gaol-qa"
  | "nexsoft-dms"
  | "nexsoft-qa"
  | "bni-confidential-story"
  | "bni-confidential-validation";

export interface ProjectShowcaseData {
  id: ProjectShowcaseKind;
  chapterNumber: string;
  sectionName: string;
  mangaStamp: string;
  companyId: string;
  companyName: string;
  companyLogo?: string;
  position: string;
  period: string;
  title: string;
  subtitle: string;
  presenterPose: CharacterPose;
  presenterSpeech: string;
  presenterNote?: string;
  overview: string;
  businessContext?: string;
  disclaimer?: string;
  externalLink?: ExternalLink;
  iframeSupported?: boolean;
  previewImage?: MediaAsset;
  mobileAppMeta?: {
    appName: string;
    developer: string;
    logo: string;
    regulatorNote: string;
    publicFeatures: string[];
  };
  responsibilities?: string[];
  modulesTested?: string[];
  toolsWithUsage?: ToolUsage[];
  positiveScenarios?: string[];
  negativeScenarios?: string[];
  defectPolicy?: string;
  results?: string;
  learnings?: string;
  confidentialSteps?: {
    step: string;
    title: string;
    description: string;
  }[];
  nextHint?: string;
}
