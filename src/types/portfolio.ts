export type Locale = "id" | "en";

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProjectRepoLink {
  label: LocalizedText;
  url: string;
}

export interface ProjectImage {
  src: string;
  alt: LocalizedText;
}

export interface ProjectItem {
  id: string;
  number: string;
  category: LocalizedText;
  role: LocalizedText;
  title: LocalizedText;
  problemAndGoal: LocalizedText;
  challengeAndSolution: LocalizedText;
  impact: LocalizedText;
  impactIcon: "trending-up" | "zap" | "gauge";
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  repoLinks?: ProjectRepoLink[];
  demoNote: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  additionalImages?: ProjectImage[];
}

export interface TechStackRow {
  category: LocalizedText;
  items: (string | LocalizedText)[];
}

export interface ExperienceItem {
  id: string;
  title: LocalizedText;
  organization: string;
  period: LocalizedText;
  highlight?: boolean;
  bullets: LocalizedText[];
}

export interface ArticleSection {
  heading: LocalizedText;
  paragraphs: LocalizedText[];
  codeSnippet?: {
    language: string;
    code: string;
  };
}

export interface ArticleItem {
  slug: string;
  categoryKey: "architecture" | "frontend" | "devops";
  category: LocalizedText;
  readTime: LocalizedText;
  publishedAt: LocalizedText;
  datePublished: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  sections: ArticleSection[];
}

export interface PortfolioData {
  profile: {
    name: string;
    role: string;
    location: string;
    email: string;
    cvUrl: string;
    cvFilename: string;
    githubUrl: string;
    linkedinUrl: string;
    whatsappUrl: string;
    whatsappDisplay: string;
    available: boolean;
  };
  hero: {
    eyebrow: LocalizedText;
    headline: LocalizedText;
    subtitle: LocalizedText;
    focusSummary: string;
    keyMetrics: LocalizedText;
    principles: { title: LocalizedText; description: LocalizedText }[];
  };
  about: {
    paragraphs: LocalizedText[];
    education: LocalizedText;
    focus: LocalizedText;
  };
  projects: ProjectItem[];
  techStack: TechStackRow[];
  experiences: ExperienceItem[];
  ui: {
    nav: {
      about: LocalizedText;
      projects: LocalizedText;
      skills: LocalizedText;
      experience: LocalizedText;
      writing: LocalizedText;
      contact: LocalizedText;
    };
    statusAvailable: LocalizedText;
    availabilityDetail: LocalizedText;
    downloadCv: LocalizedText;
    downloadCvPdf: LocalizedText;
    openMenu: LocalizedText;
    closeMenu: LocalizedText;
    primaryNavAria: LocalizedText;
    skipToContent: LocalizedText;
    articlesPageTitle: LocalizedText;
    articlesPageDescription: LocalizedText;
    notFoundPageTitle: LocalizedText;
    notFoundEyebrow: LocalizedText;
    notFoundTitle: LocalizedText;
    notFoundDesc: LocalizedText;
    notFoundBackHome: LocalizedText;
    notFoundViewArticles: LocalizedText;
    errorPageTitle: LocalizedText;
    errorEyebrow: LocalizedText;
    errorTitle: LocalizedText;
    errorDesc: LocalizedText;
    errorRetry: LocalizedText;
    errorBackHome: LocalizedText;
    loadingLabel: LocalizedText;
    heroCtaProjects: LocalizedText;
    heroCtaContact: LocalizedText;
    heroRoleLabel: LocalizedText;
    heroMetricsLabel: LocalizedText;
    heroLinksLabel: LocalizedText;
    heroPrinciplesLabel: LocalizedText;
    sections: {
      aboutEyebrow: LocalizedText;
      aboutTitle: LocalizedText;
      aboutLocation: LocalizedText;
      aboutEducation: LocalizedText;
      aboutFocus: LocalizedText;
      aboutAvailability: LocalizedText;
      aboutContact: LocalizedText;
      projectsEyebrow: LocalizedText;
      projectsTitle: LocalizedText;
      projectsDesc: LocalizedText;
      problemGoalLabel: LocalizedText;
      challengeSolutionLabel: LocalizedText;
      liveDemo: LocalizedText;
      githubRepo: LocalizedText;
      skillsEyebrow: LocalizedText;
      skillsTitle: LocalizedText;
      experienceEyebrow: LocalizedText;
      experienceTitle: LocalizedText;
      experienceDesc: LocalizedText;
      writingEyebrow: LocalizedText;
      writingTitle: LocalizedText;
      viewAllArticles: LocalizedText;
      readArticle: LocalizedText;
      allCategories: LocalizedText;
      backToHome: LocalizedText;
      backToWriting: LocalizedText;
      contactEyebrow: LocalizedText;
      contactTitle: LocalizedText;
      copyEmail: LocalizedText;
      copied: LocalizedText;
      copyFailed: LocalizedText;
      formName: LocalizedText;
      formNamePlaceholder: LocalizedText;
      formEmail: LocalizedText;
      formEmailPlaceholder: LocalizedText;
      formMessage: LocalizedText;
      formMessagePlaceholder: LocalizedText;
      formSubmit: LocalizedText;
      formSending: LocalizedText;
      formSuccess: LocalizedText;
      formError: LocalizedText;
      footerCopyright: LocalizedText;
      footerTop: LocalizedText;
    };
  };
}
