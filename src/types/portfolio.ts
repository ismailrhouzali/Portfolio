export type ProjectCategory = 
  | 'All'
  | 'Multi-Agent & LLMs'
  | 'Big Data & ML'
  | 'NLP & Knowledge Graphs'
  | 'Full-Stack & DevOps';

export type ProjectKind = 'pfe-internship' | 'academic' | 'personal' | 'demonstration';
export type ProjectStatus = 'Production' | 'Completed' | 'Research' | 'In Progress';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface DetailedMetric {
  label: string;
  value: string;
  status: 'measured' | 'not-measured';
  benchmarkDetail?: string;
}

export interface ProjectEvidenceItem {
  id: string;
  title: string;
  caption: string;
  altText: string;
  type: 'architecture' | 'schematic' | 'interface' | 'pipeline' | 'metrics';
  diagramKey?: string;
}

export interface ProjectArchitectureInfo {
  title: string;
  description: string;
  diagramKey: string;
  layers: {
    layerName: string;
    technologies: string[];
    description: string;
  }[];
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectMethodologyStep {
  step: string;
  phase: string;
  description: string;
  deliverables: string[];
}

export interface ProjectChallenge {
  challenge: string;
  mitigation: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  projectType: ProjectKind;
  status: ProjectStatus;
  featured: boolean;
  startDate: string;
  completionDate: string;
  organization?: string;
  span: 'col-span-12 lg:col-span-8' | 'col-span-12 lg:col-span-4' | 'col-span-12 lg:col-span-6';
  summary: string;
  description: string;
  problemStatement: string;
  objectives: string[];
  proposedSolution: string;
  keyFeatures: ProjectFeature[];
  technologies: string[];
  architecture: ProjectArchitectureInfo;
  methodology: ProjectMethodologyStep[];
  evaluationMetrics: DetailedMetric[];
  challenges: ProjectChallenge[];
  limitations: string[];
  lessonsLearned: string[];
  evidence: {
    mainImageAlt: string;
    mainImageCaption: string;
    gallery: ProjectEvidenceItem[];
  };
  metrics: ProjectMetric[];
  architectureHighlights: string[];
  coverImage?: string;
  coverPlaceholderColor?: string;
  githubUrl?: string;
  liveUrl?: string;
  documentationUrl?: string;
  videoUrl?: string;
}

export interface SkillItem {
  name: string;
  level?: string;
  category: string;
  iconName?: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  organizationType: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
  keyContributions: string[];
  technologies: string[];
  logoUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  honors?: string;
  description: string;
  coursework?: string[];
  logoUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  verificationUrl?: string;
  credentialId?: string;
  category?: string;
  skillsCovered: string[];
  logoUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  images?: Array<{ url: string; title: string; caption?: string }>;
}

export interface SocialLink {
  platform: 'github' | 'linkedin' | 'email' | 'phone' | 'location';
  label: string;
  value: string;
  url: string;
}

export interface PersonalProfile {
  name: string;
  shortName: string;
  headline: string;
  secondaryHeadline: string;
  location: string;
  email: string;
  phone: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  availability: {
    status: 'available' | 'busy' | 'selective';
    badgeText: string;
    description: string;
  };
  shortBio: string;
  fullBio: string[];
  philosophy: string;
  stats: {
    value: string;
    label: string;
    detail: string;
  }[];
  languages: {
    language: string;
    proficiency: string;
  }[];
}
