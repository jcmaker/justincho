/** Language-independent facts used by site + resume. */

export const SITE_URL = "https://justincho.dev";

export const PROFILE = {
  nameEn: "Justin Cho",
  nameKo: "조준형",
  titleEn: "AI Product Engineer",
  titleKo: "AI 프로덕트 엔지니어",
  subtitleEn: "Full-stack · Applied AI · B2B SaaS",
  subtitleKo: "풀스택 · Applied AI · B2B SaaS",
  locationEn: "Seoul, South Korea",
  locationKo: "대한민국 서울",
  email: "jcmaker0627@gmail.com",
  github: "https://github.com/jcmaker",
  githubLabel: "github.com/jcmaker",
  linkedin: "https://www.linkedin.com/in/justin-cho-39850a1b0/",
  linkedinLabel: "linkedin.com/in/justin-cho",
  portfolio: SITE_URL,
  portfolioLabel: "justincho.dev",
  birthYearMonth: "1999.06",
} as const;

export const RESUME_FILES = {
  en: "/justin-cho-resume.pdf",
  ko: "/justin-cho-resume-ko.pdf",
} as const;

export const METRICS = {
  gradingReductionPercent: "~80%",
  gradingFromHours: "~10",
  gradingToHours: "~2",
  /** Core E2E (author → sit → AI eval → results) shipped for initial validation */
  coreE2eWindow: "< 1 mo",
  /** Production hardening to live-exam deployable quality */
  hardeningWindow: "~3 mo",
  printerStudentsPerSemester: "~400",
  academicPilots: "2",
  prdMakerStars: 6,
  prdMakerForks: 4,
} as const;

export const EDUCATION = {
  schoolEn: "Gyeonggi University of Science and Technology",
  schoolKo: "경기과학기술대학교",
  departmentEn: "Department of Design Engineering",
  departmentKo: "디자인공학과",
  periodEn: "2023 – Present",
  periodKo: "2023 – 현재",
  noteEn:
    "Interdisciplinary coursework across product design, digital fabrication, embedded systems, and software prototyping.",
  noteKo:
    "제품 디자인, 디지털 제작, 임베디드 시스템, 소프트웨어 프로토타이핑을 아우르는 융합 전공 과정입니다.",
} as const;

export const SOCIAL = {
  github: PROFILE.github,
  linkedin: PROFILE.linkedin,
  email: `mailto:${PROFILE.email}`,
  instagram: "https://instagram.com/justinsta_627",
} as const;
