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
  caseStudy?: ProjectCaseStudy;
  interviewPrep?: ProjectInterviewPrep;
  revisionNotes?: string;
}

// ---------------------------------------------------------------------------
// Comprehensive Case Study & Interview Preparation Hub Types
// ---------------------------------------------------------------------------

export interface CaseStudyOverviewDetails {
  domain: string;
  durationDates: string;
  projectTypeNature: 'Individual' | 'Team' | 'PFE / Internship' | 'Enterprise' | 'Academic';
  exactRole: string;
  contributionsSummary: string[];
  mainTechnologies: string[];
  projectStatus: string;
  demoUrl?: string;
  demoEmbedUrl?: string;
  mainScreenshotUrl?: string;
}

export interface CaseStudyProblemContext {
  problemStatement: string;
  targetUsers: string;
  businessContext: string;
  technicalContext: string;
  existingSolutionsLimitations: string[];
  whyNecessary: string;
}

export interface CaseStudyObjectivesRequirements {
  functionalRequirements: string[];
  nonFunctionalRequirements: string[];
  technicalConstraints: string[];
  expectedOutcomes: string[];
  acceptanceCriteria: string[];
}

export interface ArchitectureComponent {
  id: string;
  name: string;
  description: string;
  inputs: string[];
  outputs: string[];
  responsibilities: string[];
  dependencies: string[];
}

export interface DatabaseSchemaTable {
  tableName: string;
  description: string;
  columns: Array<{ name: string; type: string; constraints?: string; notes?: string }>;
}

export interface ApiEndpointSpec {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'WS' | 'SSE';
  path: string;
  description: string;
  requestBody?: string;
  responseBody?: string;
}

export interface CaseStudySystemArchitecture {
  overallDiagramKey?: string;
  overallDiagramUrl?: string;
  summary: string;
  components: ArchitectureComponent[];
  dataFlowDescription: string;
  dataFlowDiagramUrl?: string;
  databaseSchema?: {
    summary: string;
    tables: DatabaseSchemaTable[];
  };
  apiArchitecture?: {
    summary: string;
    endpoints: ApiEndpointSpec[];
  };
  interComponentCommunication: string;
  infrastructureEnvironment: string;
}

export interface TechStackItemDetail {
  name: string;
  version?: string;
  role: string;
  whySelected: string;
  alternativesConsidered: string[];
  pros: string[];
  cons: string[];
  keyConceptsToUnderstand: string[];
}

export interface CaseStudyDataProcessing {
  datasetSource: string;
  datasetSizeStructure: string;
  dataQualityChallenges: string[];
  preprocessingSteps: string[];
  featureEngineering: string[];
  dataTransformations: string | string[];
  trainingTestingMethodology: string;
  pipelineArchitecture: string;
}

export type TechnicalModuleType = 
  | 'Frontend' 
  | 'Backend' 
  | 'APIs' 
  | 'Database' 
  | 'Machine Learning' 
  | 'NLP and LLM' 
  | 'RAG' 
  | 'Agents and orchestration' 
  | 'Testing and integration';

export interface ModuleCodeSnippet {
  title: string;
  language: string;
  code: string;
  explanation?: string;
}

export interface TechnicalModule {
  id: string;
  name: string;
  type: TechnicalModuleType;
  purpose: string;
  implementationExplanation: string;
  importantConcepts: string[];
  codeSnippets: ModuleCodeSnippet[];
  screenshots?: Array<{ url: string; caption: string }>;
  challenges: string[];
  potentialInterviewQuestions: string[];
}

export interface CaseStudyAIMLMethodology {
  modelSelectionRationale: string;
  modelArchitectureDetails: string;
  trainingStrategy: string;
  hyperparameters: Record<string, string>;
  evaluationMetricsUsed: string[];
  experimentalComparisons: Array<{ baseline: string; proposed: string; metric: string; delta: string }>;
  resultsAndLimitations: string;
  llmRagDetails?: {
    embeddingModels: string;
    chunkingStrategy: string;
    vectorDatabase: string;
    retrievalMethodology: string;
    promptEngineering: string;
    evaluationMethodology: string;
    hallucinationManagement: string;
  };
}

export interface StructuredChallenge {
  id: string;
  problem: string;
  rootCause: string;
  possibleApproaches: string[];
  chosenSolution: string;
  justification: string;
  actualResults: string;
  lessonsLearned: string;
}

export interface CaseStudyResultsEvaluation {
  measuredPerformance: Array<{ metric: string; value: string; baseline?: string; isMeasured: boolean; description?: string }>;
  benchmarkResults: string[];
  comparisonTables?: Array<{ title: string; columns: string[]; rows: (string | number)[][] }>;
  testingEvidence: string[];
  knownLimitations: string[];
}

export interface CaseStudyLimitationsFuture {
  currentLimitations: string[];
  technicalDebt: string[];
  scalabilityConsiderations: string[];
  potentialImprovements: string[];
  futureArchitectureRoadmap: string[];
}

export interface CaseStudyPersonalContribution {
  myDirectContributions: string[];
  teamOrCollaborativeContributions: string[];
  whatIDesigned: string[];
  whatIImplemented: string[];
  whatIEvaluated: string[];
  lessonsLearnedPersonally: string[];
}

export interface ProjectCaseStudy {
  overview?: CaseStudyOverviewDetails;
  problemContext?: CaseStudyProblemContext;
  objectivesRequirements?: CaseStudyObjectivesRequirements;
  systemArchitecture?: CaseStudySystemArchitecture;
  techStackDetails?: TechStackItemDetail[];
  dataProcessing?: CaseStudyDataProcessing;
  technicalModules?: TechnicalModule[];
  aimlMethodology?: CaseStudyAIMLMethodology;
  challengesDecisions?: StructuredChallenge[];
  resultsEvaluation?: CaseStudyResultsEvaluation;
  limitationsFuture?: CaseStudyLimitationsFuture;
  personalContribution?: CaseStudyPersonalContribution;
}

// ---------------------------------------------------------------------------
// Interview Preparation Hub Types
// ---------------------------------------------------------------------------

export type InterviewQuestionCategory = 
  | 'Project Understanding'
  | 'Architecture & System Design'
  | 'Technology Stack'
  | 'Data Engineering'
  | 'Machine Learning & AI'
  | 'Implementation & Coding'
  | 'Database & API'
  | 'Security & Testing'
  | 'Performance & Scalability'
  | 'Challenges & Problem Solving'
  | 'Technical Decisions'
  | 'Behavioral Questions';

export type InterviewQuestionDifficulty = 'Easy' | 'Intermediate' | 'Advanced';

export type SelfAssessmentLevel = 
  | 'not_understood' 
  | 'need_revision' 
  | 'can_answer' 
  | 'deep_explanation';

export interface InterviewQuestionItem {
  id: string;
  question: string;
  difficulty: InterviewQuestionDifficulty;
  category: InterviewQuestionCategory;
  relatedModule?: string;
  suggestedAnswer: string;
  keyConceptsToMention: string[];
  followUpQuestions?: string[];
  commonMistakes?: string[];
  codeOrDocReference?: string;
  isVerifiedFact?: boolean;
}

export interface QuickInterviewPitches {
  pitch30s: string;
  pitch2min: string;
  pitch5min: string;
  keyConcepts: string[];
  top10Questions: string[];
  challengingDecisions: string[];
  mustAnswerQuestions: string[];
}

export interface ProjectInterviewPrep {
  pitches: QuickInterviewPitches;
  questions: InterviewQuestionItem[];
}

export interface RevisionProgressItem {
  questionId: string;
  projectSlug: string;
  reviewed: boolean;
  selfAssessment?: SelfAssessmentLevel;
  lastReviewedAt?: string;
  personalNotes?: string;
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
  portraitUrl?: string;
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
