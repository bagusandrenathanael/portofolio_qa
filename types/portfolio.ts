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
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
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
  isAdditionalUnconfirmed?: boolean;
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
  demoUrl?: string;
  repoUrl?: string;
}
