import {
  awards,
  capabilities,
  experience,
  outcomes,
  resumeCopy,
  skillGroups,
  ui,
} from "./copy";
import { projects } from "./projects";
import {
  EDUCATION,
  METRICS,
  PROFILE,
  RESUME_FILES,
  SITE_URL,
  SOCIAL,
} from "./shared";
import type { Language, ProjectCaseStudy } from "./types";

export type { Language, ProjectCaseStudy } from "./types";
export {
  awards,
  capabilities,
  EDUCATION,
  experience,
  METRICS,
  outcomes,
  PROFILE,
  projects,
  RESUME_FILES,
  resumeCopy,
  SITE_URL,
  skillGroups,
  SOCIAL,
  ui,
};

export const locales: Language[] = ["en", "ko"];

export function isLanguage(value: string): value is Language {
  return value === "en" || value === "ko";
}

export function t<T extends Record<Language, string>>(
  value: T,
  lang: Language,
): string {
  return value[lang];
}

export function getUi(lang: Language) {
  return ui[lang];
}

export function getResumeCopy(lang: Language) {
  return resumeCopy[lang];
}

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return projects.filter((p) => p.featured);
}

export function getAdditionalProjects(): ProjectCaseStudy[] {
  return projects.filter((p) => p.additional);
}

export function getLabProjects(): ProjectCaseStudy[] {
  return projects.filter((p) => p.lab);
}

export function getProject(slug: string): ProjectCaseStudy | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getResumeProjects(lang: Language) {
  // Quest-On is covered in Experience — keep Selected Projects non-duplicative.
  const order = ["dashpi-aigo", "printer", "prd-maker", "gtec-board"];
  return order
    .map((slug) => getProject(slug))
    .filter((p): p is ProjectCaseStudy => Boolean(p))
    .map((p) => ({
      slug: p.slug,
      name: t(p.name, lang),
      period: p.resumePeriod ? t(p.resumePeriod, lang) : undefined,
      role: p.resumeRole ? t(p.resumeRole, lang) : t(p.role, lang),
      summary: p.resumeSummary ? t(p.resumeSummary, lang) : t(p.oneLine, lang),
      tech: (p.resumeTech ?? p.cardTechnologies).join(", "),
      links: [p.links.live, p.links.github, p.links.githubSecondary].filter(
        (u): u is string => Boolean(u),
      ),
      status: p.status,
    }));
}

export function getResumeAwards() {
  return awards
    .filter((a) => a.resume !== false)
    .sort((a, b) => a.priority - b.priority);
}

export function getPersonJsonLd(lang: Language) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: lang === "ko" ? PROFILE.nameKo : PROFILE.nameEn,
    jobTitle: lang === "ko" ? PROFILE.titleKo : PROFILE.titleEn,
    url: SITE_URL,
    email: PROFILE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: lang === "ko" ? "서울" : "Seoul",
      addressCountry: "KR",
    },
    sameAs: [PROFILE.github, PROFILE.linkedin],
  };
}
