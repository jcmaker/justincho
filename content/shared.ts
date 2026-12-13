/** Language-independent facts used by site + resume. */

export const SITE_URL = "https://justincho.dev";

export const PROFILE = {
  nameEn: "Justin Cho",
  nameKo: "조준형",
  titleEn: "Full-stack Engineer · Applied AI",
  titleKo: "풀스택 개발자 · Applied AI",
  subtitleEn:
    "Product Engineering · TypeScript/Next.js · Python · Production AI Systems",
  subtitleKo: "프로덕트 엔지니어링 · TypeScript/Next.js · Python · LLM 응용",
  locationEn: "Seoul, South Korea",
  locationKo: "대한민국 서울",
  email: "jcmaker0627@gmail.com",
  github: "https://github.com/jcmaker",
  githubLabel: "github.com/jcmaker",
  linkedin: "https://www.linkedin.com/in/justin-cho-39850a1b0/",
  linkedinLabel: "linkedin.com/in/justin-cho",
  portfolio: SITE_URL,
  portfolioLabel: "justincho.dev",
} as const;

export const RESUME_FILES = {
  en: "/justin-cho-resume.pdf",
  ko: "/justin-cho-resume-ko.pdf",
  koDetailed: "/justin-cho-resume-ko-2p.pdf",
} as const;

export const METRICS = {
  gradingReductionPercent: "~80%",
  gradingFromHours: "~10",
  gradingToHours: "~2",
  /** Core E2E (author → sit → AI eval → results) shipped for initial validation */
  coreE2eWindow: "< 1 mo",
  /** Production hardening to live-exam deployable quality */
  hardeningWindow: "~3 mo",
  universitiesCount: "4",
  cumulativeAttempts: "441",
  instructorReuseRate: "3/3 (100%)",
  dashpiPythonTests: 207,
  printerStudentsPerSemester: "~400",
  prdMakerStars: 17,
  prdMakerForks: 8,
} as const;

export const EDUCATION = {
  schoolEn: "Gyeonggi University of Science and Technology",
  schoolKo: "경기과학기술대학교",
  departmentEn: "Department of Design Engineering",
  departmentKo: "디자인공학과",
  periodEn: "Feb 2023 – Feb 2027 (Expected)",
  periodKo: "2023.02 – 2027.02 (졸업 예정)",
  gpaEn: "GPA 3.95 / 4.5",
  gpaKo: "학점 3.95 / 4.5",
  noteEn:
    "Interdisciplinary coursework across product design, digital fabrication, embedded systems, and software prototyping.",
  noteKo:
    "제품 디자인, 디지털 제작, 임베디드 시스템, 소프트웨어 프로토타이핑 융합 전공",
} as const;

export const SOCIAL = {
  github: PROFILE.github,
  linkedin: PROFILE.linkedin,
  email: `mailto:${PROFILE.email}`,
  instagram: "https://instagram.com/justinsta_627",
} as const;
