export type Language = "en" | "ko";

export type ProjectStatus =
  | "production"
  | "beta"
  | "open-source"
  | "in-progress"
  | "archived";

export type ImpactScope = "individual" | "team" | "product";

export type LocalizedString = Record<Language, string>;

export type ImpactMetric = {
  value: string;
  label: LocalizedString;
  scope: ImpactScope;
};

export type BuildPhase = {
  title: LocalizedString;
  when: LocalizedString;
  body: LocalizedString;
};

export type Decision = {
  title: LocalizedString;
  context: LocalizedString;
  decision: LocalizedString;
  tradeoff: LocalizedString;
};

export type ProjectScreenshot = {
  src: string;
  alt: LocalizedString;
  caption?: LocalizedString;
};

export type ProjectCaseStudy = {
  slug: string;
  featured: boolean;
  additional?: boolean;
  lab?: boolean;
  name: LocalizedString;
  status: ProjectStatus;
  category: LocalizedString;
  oneLine: LocalizedString;
  summary: LocalizedString;
  timeline?: LocalizedString;
  resumePeriod?: LocalizedString;
  resumeRole?: LocalizedString;
  compactRole?: LocalizedString;
  resumeSummary?: LocalizedString;
  resumeBullets?: LocalizedString[];
  compactBullets?: LocalizedString[];
  resumeTech?: string[];
  compactTech?: string[];
  phases?: BuildPhase[];
  team?: LocalizedString;
  role: LocalizedString;
  ownership: LocalizedString[];
  users: LocalizedString[];
  context: LocalizedString;
  problem: LocalizedString;
  constraints: LocalizedString[];
  discovery?: LocalizedString[];
  solution: LocalizedString;
  architecture?: {
    summary: LocalizedString;
    components: LocalizedString[];
  };
  decisions: Decision[];
  deployment?: LocalizedString;
  operations?: LocalizedString[];
  impact: ImpactMetric[];
  lessons?: LocalizedString[];
  technologies: string[];
  cardTechnologies: string[];
  screenshots: ProjectScreenshot[];
  links: {
    live?: string;
    github?: string;
    githubSecondary?: string;
  };
};

export type ExperienceItem = {
  id: string;
  title: LocalizedString;
  when: LocalizedString;
  bullets: LocalizedString[];
  compactBullets: LocalizedString[];
};

export type Award = {
  year: string;
  name: LocalizedString;
  lead: LocalizedString;
  detail: LocalizedString;
  priority: number;
  resume?: boolean;
};

export type CompactAward = {
  year: string;
  lead: LocalizedString;
  detail: LocalizedString;
};

export type SkillGroup = {
  id: string;
  label: LocalizedString;
  items: string[];
  resumeDisplay: string;
};

export type Capability = {
  id: string;
  title: LocalizedString;
  body: LocalizedString;
};

export type Outcome = {
  id: string;
  value: string;
  label: LocalizedString;
  detail: LocalizedString;
  scope: ImpactScope;
};
