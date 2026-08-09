import { METRICS } from "./shared";
import type {
  Award,
  Capability,
  ExperienceItem,
  Outcome,
  SkillGroup,
} from "./types";

export const experience: ExperienceItem[] = [
  {
    id: "quest-on",
    title: {
      en: "Quest-On — Co-Founder & Lead Product Engineer",
      ko: "Quest-On — 공동창업자 · 리드 프로덕트 엔지니어",
    },
    when: {
      en: "Seoul, Korea · Aug 2025 – Present",
      ko: "서울 · 2025.08 – 현재",
    },
    bullets: [
      {
        en: "Translated university assessment workflows into product requirements and implemented the core E2E flow of an AI assessment SaaS within one month to begin initial validation. Then hardened the product to a level ready for live university exams within about three months.",
        ko: "대학 평가 운영 흐름을 제품 요구사항으로 구체화하고, 한 달 이내에 AI 평가 SaaS의 핵심 E2E 플로우를 구현해 초기 검증을 시작했습니다. 이후 약 3개월 내 실제 대학 시험에 배포 가능한 수준으로 제품을 고도화했습니다.",
      },
      {
        en: "Designed and implemented the full-stack system across exam authoring, submissions, role-based access, AI-assisted rubric evaluation, and result review using Next.js, PostgreSQL/Supabase, Clerk, and an OpenAI-powered evaluation layer.",
        ko: "시험 생성, 응시, 역할 기반 권한, AI 루브릭 평가, 결과 확인까지 전체 시스템을 Next.js, PostgreSQL/Supabase, Clerk 및 OpenAI 기반 평가 계층으로 구현했습니다.",
      },
      {
        en: "Partnered with the business-development co-founder and instructors to convert field requirements into product features and operated the service in live university exam environments.",
        ko: "사업개발 공동창업자 및 교수자와 협업해 현장 요구사항을 제품 기능으로 전환하고 실제 대학 시험 환경에서 서비스를 운영했습니다.",
      },
      {
        en: "Reduced grading work from approximately 10 hours to about 2 hours through automated rubric-based evaluation and structured feedback.",
        ko: "자동 루브릭 평가와 구조화된 피드백을 통해 기존 약 10시간이 걸리던 채점 업무를 약 2시간으로 줄였습니다.",
      },
    ],
  },
];

export const outcomes: Outcome[] = [
  {
    id: "core-e2e",
    value: METRICS.coreE2eWindow,
    label: {
      en: "Core E2E flow shipped",
      ko: "핵심 E2E 플로우 구현",
    },
    detail: {
      en: "Quest-On · Initial validation · Individual ownership",
      ko: "Quest-On · 초기 검증 · 개인 오너십",
    },
    scope: "individual",
  },
  {
    id: "grading",
    value: METRICS.gradingReductionPercent,
    label: {
      en: "Grading workload reduced",
      ko: "채점 업무 감소",
    },
    detail: {
      en: `~${METRICS.gradingFromHours.replace("~", "")}h → ~${METRICS.gradingToHours.replace("~", "")}h · Product outcome`,
      ko: `약 ${METRICS.gradingFromHours.replace("~", "")}시간 → ${METRICS.gradingToHours.replace("~", "")}시간 · 제품 성과`,
    },
    scope: "product",
  },
  {
    id: "pilots",
    value: METRICS.academicPilots,
    label: {
      en: "Universities in pilot operation",
      ko: "파일럿 운영 대학",
    },
    detail: {
      en: "Quest-On · Team adoption",
      ko: "Quest-On · 팀 도입",
    },
    scope: "team",
  },
  {
    id: "printer",
    value: METRICS.printerStudentsPerSemester,
    label: {
      en: "Students using the operations system / semester",
      ko: "학기당 운영 시스템 이용 학생",
    },
    detail: {
      en: "3D printer operations · Product usage",
      ko: "3D 프린터 운영 · 제품 사용",
    },
    scope: "product",
  },
];

export const capabilities: Capability[] = [
  {
    id: "scope",
    title: {
      en: "Scope the problem",
      ko: "문제 범위 설정",
    },
    body: {
      en: "Turn ambiguous operational pain points into a concrete product scope, user flow, and measurable outcome.",
      ko: "모호한 운영 문제를 구체적인 제품 범위, 사용자 흐름, 검증 가능한 결과로 바꿉니다.",
    },
  },
  {
    id: "build",
    title: {
      en: "Build end-to-end",
      ko: "끝까지 구현",
    },
    body: {
      en: "Design and implement the frontend, backend, data model, permissions, AI workflow, and deployment path.",
      ko: "프론트엔드, 백엔드, 데이터 모델, 권한, AI 워크플로와 배포 구조를 함께 설계하고 구현합니다.",
    },
  },
  {
    id: "deploy",
    title: {
      en: "Deploy and iterate",
      ko: "배포하고 개선",
    },
    body: {
      en: "Operate software in real usage environments, collect feedback, and convert repeated needs into reusable product capabilities.",
      ko: "실제 사용 환경에서 소프트웨어를 운영하고, 피드백과 반복되는 요구를 재사용 가능한 제품 기능으로 전환합니다.",
    },
  },
];

export const awards: Award[] = [
  {
    year: "2026",
    priority: 1,
    resume: true,
    name: {
      en: "Grand Prize — AI-based Gyeonggi Local Creator Startup Competition",
      ko: "AI 기반 경기도형 로컬크리에이터 실전창업 경진대회 — 대상",
    },
  },
  {
    year: "2026",
    priority: 2,
    resume: true,
    name: {
      en: "AX Talent War — Top 10% AI Talent Selection",
      ko: "AX 인재전쟁 — 상위 10% AI 인재 선정",
    },
  },
  {
    year: "2026",
    priority: 3,
    resume: true,
    name: {
      en: "KTVF Startup Level Up Project — Top 12 Finalist",
      ko: "KTVF Startup Level Up Project — Top 12 Finalist",
    },
  },
  {
    year: "2025",
    priority: 4,
    resume: true,
    name: {
      en: "SNAAC (Seoul National University Accelerator) — Final Round",
      ko: "SNAAC(서울대 액셀러레이터) — 최종 라운드 진출",
    },
  },
  {
    year: "2025",
    priority: 5,
    resume: true,
    name: {
      en: "Startup Express (Korea University) — Final Round",
      ko: "Startup Express(고려대) — 최종 라운드 진출",
    },
  },
  {
    year: "2019",
    priority: 6,
    resume: true,
    name: {
      en: "KoreaIT Academy — Web Service Development Competition 1st Place",
      ko: "KoreaIT Academy — 웹 서비스 개발대회 1위",
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "core",
    label: { en: "Core Engineering", ko: "핵심 엔지니어링" },
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    id: "product",
    label: { en: "Product & Frontend", ko: "제품 · 프론트엔드" },
    items: [
      "Next.js",
      "React",
      "React Native / Expo",
      "Tailwind CSS",
      "Three.js",
    ],
  },
  {
    id: "backend",
    label: { en: "Backend & Data", ko: "백엔드 · 데이터" },
    items: ["Node.js", "FastAPI", "PostgreSQL", "Supabase", "Convex", "Prisma"],
  },
  {
    id: "ai",
    label: { en: "Applied AI", ko: "Applied AI" },
    items: [
      "LLM orchestration",
      "OpenAI API",
      "Vercel AI SDK",
      "Rubric-based evaluation",
    ],
  },
  {
    id: "ai-coding-tools",
    label: { en: "AI Coding Tools", ko: "AI 코딩 도구" },
    items: ["Cursor", "Claude Code", "Codex"],
  },
  {
    id: "infra",
    label: { en: "Infrastructure", ko: "인프라" },
    items: ["Docker", "Vercel", "Git"],
  },
  {
    id: "embedded",
    label: { en: "Embedded / Edge", ko: "임베디드 · 엣지" },
    items: [
      "Raspberry Pi",
      "C/C++",
      "ESP8266",
      "YOLO (working knowledge)",
      "ByteTrack (working knowledge)",
    ],
  },
];

export const ui = {
  en: {
    eyebrow: "AI Product Engineer · Seoul, South Korea",
    headline: "I turn real operational problems into deployed AI products.",
    description:
      "I work end-to-end across problem scoping, system design, full-stack implementation, and production rollout. I built Quest-On for live university assessments and shipped operational software used by hundreds of students.",
    availability:
      "Interested in AI Product Engineering, Product Engineering, FDE, and AX opportunities.",
    hiring: "If you are hiring, reach out via email.",
    ctaPrimary: "View Selected Work",
    ctaResume: "View Resume",
    ctaDownload: "Download PDF",
    sections: {
      outcomes: "Selected Outcomes",
      projects: "Selected Work",
      additional: "Open Source & Additional Work",
      lab: "Lab / In Progress",
      experience: "Experience",
      how: "How I Work",
      education: "Education",
      awards: "Awards & Selections",
      skills: "Technical Skills",
      contact: "Contact",
    },
    howNote:
      "Use Cursor, Claude Code, and Codex to accelerate implementation and review while retaining explicit test, diff-review, and acceptance criteria.",
    labels: {
      problem: "Problem",
      users: "Users & stakeholders",
      keyDecision: "Key decisions",
      result: "Measured impact",
      myRole: "My role",
      backToHome: "Back to Home",
      viewCode: "View Code",
      live: "Live",
      role: "Role",
      impact: "Impact",
      status: "Status",
      context: "Operational context",
      constraints: "Constraints",
      ownership: "My ownership",
      solution: "Solution",
      architecture: "System architecture",
      deployment: "Deployment & operations",
      lessons: "Lessons",
      technologies: "Technologies",
      overview: "Overview",
      discovery: "Discovery",
      buildTimeline: "Build timeline",
      evidence: "Evidence links",
    },
    status: {
      production: "Production",
      beta: "Beta",
      "open-source": "Open source",
      "in-progress": "In progress",
      archived: "Archived",
    },
    scope: {
      individual: "Individual ownership",
      team: "Team adoption",
      product: "Product outcome",
    },
    contactHeadline:
      "Have an operational problem that needs to become a working product?",
    contactBody:
      "I’m interested in AI Product Engineering, Product Engineering, FDE, and AX opportunities.",
    emailMe: "Email me",
    viewGithub: "View GitHub",
    viewLinkedin: "View LinkedIn",
    skipToContent: "Skip to content",
    navAria: "Primary",
    languageEn: "English",
    languageKo: "한국어",
  },
  ko: {
    eyebrow: "AI 프로덕트 엔지니어 · 대한민국 서울",
    headline: "현장의 운영 문제를 실제로 사용되는 AI 제품으로 만듭니다.",
    description:
      "문제 범위 설정과 시스템 설계부터 풀스택 구현, 배포, 운영까지 직접 책임집니다. 대학 실제 시험에 사용된 Quest-On과 학기당 약 400명이 사용하는 운영 시스템을 개발했습니다.",
    availability:
      "AI 프로덕트 엔지니어, 프로덕트 엔지니어, FDE·AX 직무를 중심으로 기회를 찾고 있습니다.",
    hiring: "채용 중이라면 이메일로 연락 주세요.",
    ctaPrimary: "주요 프로젝트 보기",
    ctaResume: "이력서 보기",
    ctaDownload: "PDF 다운로드",
    sections: {
      outcomes: "주요 성과",
      projects: "주요 프로젝트",
      additional: "오픈소스 · 기타 작업",
      lab: "랩 / 진행 중",
      experience: "경력",
      how: "일하는 방식",
      education: "학력",
      awards: "수상 및 선정",
      skills: "기술",
      contact: "연락",
    },
    howNote:
      "Cursor·Claude Code·Codex로 구현·리뷰를 가속하되, 테스트·diff 검토·수락 기준은 명시적으로 유지합니다.",
    labels: {
      problem: "문제",
      users: "사용자 · 이해관계자",
      keyDecision: "핵심 결정",
      result: "측정된 성과",
      myRole: "역할",
      backToHome: "홈으로 돌아가기",
      viewCode: "코드 보기",
      live: "Live",
      role: "역할",
      impact: "성과",
      status: "상태",
      context: "운영 맥락",
      constraints: "제약",
      ownership: "내가 담당한 것",
      solution: "해결",
      architecture: "시스템 아키텍처",
      deployment: "배포 · 운영",
      lessons: "배운 점",
      technologies: "기술",
      overview: "개요",
      discovery: "디스커버리",
      buildTimeline: "빌드 타임라인",
      evidence: "근거 링크",
    },
    status: {
      production: "프로덕션",
      beta: "베타",
      "open-source": "오픈소스",
      "in-progress": "진행 중",
      archived: "아카이브",
    },
    scope: {
      individual: "개인 오너십",
      team: "팀 도입",
      product: "제품 성과",
    },
    contactHeadline:
      "현장의 문제를 실제 작동하는 제품으로 바꾸는 엔지니어를 찾고 있나요?",
    contactBody:
      "AI 프로덕트 엔지니어, 프로덕트 엔지니어, FDE·AX 직무를 중심으로 기회를 찾고 있습니다.",
    emailMe: "이메일 보내기",
    viewGithub: "GitHub 보기",
    viewLinkedin: "LinkedIn 보기",
    skipToContent: "본문으로 건너뛰기",
    navAria: "주요",
    languageEn: "English",
    languageKo: "한국어",
  },
} as const;

export const resumeCopy = {
  en: {
    summary:
      "AI Product Engineer and startup co-founder who turns operational problems into deployable AI products. Built Quest-On end-to-end and operated it in live university exam environments, reducing grading work by approximately 80% through automated rubric evaluation. Also shipped a campus operations system used by around 400 students per semester. Works primarily with TypeScript/Next.js, Python, PostgreSQL/Supabase, and LLM application systems.",
    headings: {
      summary: "SUMMARY",
      experience: "EXPERIENCE",
      projects: "SELECTED PROJECTS",
      education: "EDUCATION",
      skills: "TECHNICAL SKILLS",
      awards: "AWARDS & SELECTIONS",
    },
  },
  ko: {
    summary:
      "현장의 운영 문제를 실제 배포 가능한 AI 제품으로 구현하는 AI 프로덕트 엔지니어이자 공동창업자입니다. Quest-On을 E2E로 설계·개발해 대학 실제 시험 환경에서 운영했으며, 자동 루브릭 평가를 통해 채점 업무를 약 80% 줄였습니다. 학기당 약 400명이 사용하는 캠퍼스 운영 시스템도 개발했으며, TypeScript/Next.js, Python, PostgreSQL/Supabase 및 LLM 응용 시스템을 주로 다룹니다.",
    headings: {
      summary: "소개",
      experience: "경력",
      projects: "주요 프로젝트",
      education: "학력",
      skills: "기술",
      awards: "수상 및 선정",
    },
  },
} as const;
