import {
  awards,
  capabilities,
  compactAwards,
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
  compactAwards,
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

function mapResumeProjects(
  slugs: string[],
  lang: Language,
  variant: "compact" | "detailed",
) {
  return slugs
    .map((slug) => getProject(slug))
    .filter((p): p is ProjectCaseStudy => Boolean(p))
    .map((p) => {
      const bulletsSource =
        variant === "compact"
          ? (p.compactBullets ?? p.resumeBullets)
          : (p.resumeBullets ?? p.compactBullets);
      const roleSource =
        variant === "compact"
          ? (p.compactRole ?? p.resumeRole ?? p.role)
          : (p.resumeRole ?? p.role);
      const techSource =
        variant === "compact"
          ? (p.compactTech ?? p.resumeTech ?? p.cardTechnologies)
          : (p.resumeTech ?? p.cardTechnologies);
      const allLinks = [
        p.links.live,
        p.links.github,
        p.links.githubSecondary,
      ].filter((u): u is string => Boolean(u));
      const links = variant === "compact" ? allLinks.slice(0, 1) : allLinks;
      return {
        slug: p.slug,
        name: t(p.name, lang),
        period: p.resumePeriod ? t(p.resumePeriod, lang) : undefined,
        role: t(roleSource, lang),
        bullets: bulletsSource
          ? bulletsSource.map((b) => t(b, lang))
          : [t(p.resumeSummary ?? p.oneLine, lang)],
        tech: techSource.join(", "),
        links,
        status: p.status,
      };
    });
}

export function getCompactResumeProjects(lang: Language) {
  // Option A (1p diet): 3 flagship non-experience projects; GTEC Board delegated to 1-line note.
  return mapResumeProjects(
    ["dashpi-aigo", "printer", "prd-maker"],
    lang,
    "compact",
  );
}

export function getResumeProjects(lang: Language) {
  // Option B (2p detailed): all 4 non-experience projects.
  return mapResumeProjects(
    ["dashpi-aigo", "printer", "prd-maker", "gtec-board"],
    lang,
    "detailed",
  );
}

export function getCompactResumeAwards() {
  return compactAwards;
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
