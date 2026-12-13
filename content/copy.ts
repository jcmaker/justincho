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
    id: "glowuprizz",
    title: {
      en: "GlowUpRizz — Developer",
      ko: "글로우업리즈 (GlowUpRizz) — 개발자",
    },
    when: {
      en: "Seoul, Korea · Sep 2026 – Present",
      ko: "서울 · 2026.09 – 현재",
    },
    bullets: [
      {
        en: "Engineered and shipped core billing and operational features for a production LMS (Mua Class), catching and fixing a missed-billing defect prior to launching per-student recurring billing-date updates (0 ERROR logs in production).",
        ko: "상용 LMS(무아클래스) 핵심 결제·운영 기능 개발 및 프로덕션 배포: 정기결제 수강생별 결제일 변경 기능 배포 전 결제 누락 결함을 사전 차단해 앱 로그 ERROR 0건으로 안정 배포",
      },
      {
        en: "Implemented automated refund-estimation logic from business rules (359 lifetime & 219 3-month accounts), ran live enrollment migration scripts (601 ACTIVE enrollments), and registered 245 course resources with zero errors.",
        ko: "환불 정책을 자동 환불 견적 로직으로 구현(대상 평생 359명 · 3개월 219명 산출)하고, 종료 강의 수강생 이관 스크립트 운영 실행(ACTIVE 601건 처리) 및 강의 자료 245건 무오류 등록",
      },
      {
        en: "Improved admin productivity with Cmd+K quick navigation (+0.7KB gzip, 0 server requests for menu search), 4 table-UX PRs (row height 228px → 106px), and automated quest verification with tiered rewards (40/41 auto-approved).",
        ko: "관리자 백오피스 생산성 개선: Cmd+K 빠른 검색 구현(초기 번들 +0.7KB gzip, 메뉴 검색 서버 요청 0건), 테이블 UX 개선 PR 4건(행 높이 228px → 106px), 선언문 퀘스트 자동 승인·차등 리워드 배포(41건 중 40건 자동 승인)",
      },
      {
        en: "Built rizz-shorts solo and migrated it to company infrastructure, resolving Railway IP-based YouTube blocks via a dedicated static proxy.",
        ko: "사내 숏폼 자동화 도구(rizz-shorts)를 단독 설계·개발해 회사 인프라로 이관하고, Railway IP 기반 YouTube 차단 문제를 고정 프록시 구조로 해결",
      },
    ],
  },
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
        en: "Translated university assessment operations into product requirements and built the core E2E platform (authoring, submissions, RBAC, AI rubric pre-grading, instructor approval) with Next.js, TypeScript, PostgreSQL/Supabase, Clerk, and OpenAI API (validation E2E in <1 month; hardened for live exams in ~3 months).",
        ko: "대학 서술형·과제 평가 흐름을 제품 요구사항으로 구조화하고 시험 생성 → 응시 → 역할 기반 권한 → AI 루브릭 가채점 → 교수자 확정까지 핵심 E2E 시스템을 Next.js, TypeScript, PostgreSQL/Supabase, Clerk, OpenAI API로 설계·개발 (1개월 내 초기 검증용 E2E 구현 → 약 3개월 내 실전 대학 시험 수준 고도화)",
      },
      {
        en: "Operated across 4 universities (live exams at Hongik, Dongguk, and Hanyang Universities; coursework at Korea University, including MBA courses), supporting 441 cumulative attempts with 3/3 (100%) instructor reuse (same-day incident fix & 24h iteration during a 53-student Hanyang midterm).",
        ko: "4개 대학(홍익대·동국대·한양대 실제 시험, 고려대 과제 포함) 실전 수업·MBA 환경에서 운영해 누적 441회 응시 지원 및 교수자 재사용률 3/3(100%) 기록 (한양대 53명·13문항 중간고사 당일 장애 해결 및 피드백 1일 내 반영)",
      },
      {
        en: "Designed a human-in-the-loop rubric evaluation workflow (AI pre-grading + evidence summary + instructor approval) to mitigate LLM misgrading and prompt-injection risks, reducing grading effort from ~10h to ~2h (~80%, instructor-reported).",
        ko: "LLM 오채점·프롬프트 왜곡 리스크를 통제하는 교수자 루브릭 기반 가채점 + 근거 요약 + 최종 승인 플로우를 설계해 채점 업무를 약 10시간에서 약 2시간으로 단축(약 80% 절감, 홍익대 교수자 후기 기준)",
      },
    ],
  },
];

export const outcomes: Outcome[] = [
  {
    id: "universities",
    value: `${METRICS.universitiesCount} / ${METRICS.cumulativeAttempts}`,
    label: {
      en: "Universities & cumulative live attempts",
      ko: "운영 대학 · 누적 응시 수",
    },
    detail: {
      en: `Quest-On · ${METRICS.instructorReuseRate} instructor reuse · Team adoption`,
      ko: `Quest-On · 교수자 재사용률 ${METRICS.instructorReuseRate} · 팀 도입`,
    },
    scope: "team",
  },
  {
    id: "grading",
    value: METRICS.gradingReductionPercent,
    label: {
      en: "Grading workload reduced",
      ko: "채점 업무 감소",
    },
    detail: {
      en: `~${METRICS.gradingFromHours.replace("~", "")}h → ~${METRICS.gradingToHours.replace("~", "")}h · Quest-On · Product outcome`,
      ko: `약 ${METRICS.gradingFromHours.replace("~", "")}시간 → ${METRICS.gradingToHours.replace("~", "")}시간 · Quest-On · 제품 성과`,
    },
    scope: "product",
  },
  {
    id: "dashpi-awards",
    value: "3x 1st",
    label: {
      en: "Minister's Award & Grand Prizes",
      ko: "장관상 · 대상 3관왕",
    },
    detail: {
      en: `DashPi / AIGO · ${METRICS.dashpiPythonTests} Python tests · Solo AI/Backend/Web/App Lead`,
      ko: `DashPi / AIGO · Python 테스트 ${METRICS.dashpiPythonTests}개 · AI·백엔드·웹/앱 1인 리드`,
    },
    scope: "team",
  },
  {
    id: "printer",
    value: METRICS.printerStudentsPerSemester,
    label: {
      en: "Students using campus ops / semester",
      ko: "학기당 운영 시스템 이용 학생",
    },
    detail: {
      en: "3D Printer Management System · ~2 yrs solo ops · Product usage",
      ko: "3D 프린터 관리 시스템 · 약 2년 단독 운영 · 제품 사용",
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
      en: "Minister's Award (Gold / 1st Place) — GTEC Design & Engineering Fair (Ministry of Trade, Industry and Resources, MOTIR) · DashPi/AIGO",
      ko: "GTEC Design & Engineering Fair — 산업통상부 장관상 (금상 · 1위) · DashPi/AIGO",
    },
  },
  {
    year: "2026",
    priority: 2,
    resume: true,
    name: {
      en: "Grand Prize (1st Place, GBSA President's Award) — Gyeonggi Industry-Academia Future Growth Fair (GAIA) · DashPi/AIGO",
      ko: "경기도 지산학 미래성장페어 창업아이디어경진대회 (GAIA) — 경기도경제과학진흥원장상 (대상 · 1위) · DashPi/AIGO",
    },
  },
  {
    year: "2026",
    priority: 3,
    resume: true,
    name: {
      en: "Grand Prize (1st Place, University President's Award) — AI-based Gyeonggi Local Creator Startup Competition · DashPi/AIGO",
      ko: "AI기반 경기도형 로컬크리에이터 실전창업 경진대회 — 경기과학기술대학교 총장상 (대상 · 1위) · DashPi/AIGO",
    },
  },
  {
    year: "2026",
    priority: 4,
    resume: true,
    name: {
      en: "Excellence Award (2nd Place) — GTEC G-Startup League · Quest-On",
      ko: "경기과학기술대학교 G-창업리그 — 최우수상 (2위) · Quest-On",
    },
  },
  {
    year: "2026",
    priority: 5,
    resume: true,
    name: {
      en: "AX Talent War (Top 10% AI Talent) · KTVF Startup Level Up Project (Top 12 Finalist) · Primer Preliminary Mentoring Team",
      ko: "AX 인재전쟁 상위 10% AI 인재 선정 · KTVF Startup Level Up Project Top 12 Finalist · Primer 예비 멘토링 팀 배정",
    },
  },
  {
    year: "2025",
    priority: 6,
    resume: true,
    name: {
      en: "SNAAC (SNU Accelerator) & Startup Express (Korea Univ.) — Final Round",
      ko: "SNAAC (서울대 액셀러레이터) · Startup Express (고려대) 최종 라운드 진출",
    },
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "core",
    label: { en: "Core / Languages", ko: "핵심 언어" },
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    id: "frontend",
    label: { en: "Frontend & Mobile", ko: "프론트엔드 · 모바일" },
    items: ["Next.js", "React", "React Native (Expo)", "Tailwind CSS"],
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
      "OpenAI API",
      "Vercel AI SDK",
      "LLM Workflows & Rubric Evaluation",
      "YOLO",
      "ByteTrack",
    ],
  },
  {
    id: "infra",
    label: { en: "Infrastructure & Tools", ko: "인프라 · 도구" },
    items: ["Railway", "Vercel", "Docker", "Git", "GitHub Actions"],
  },
  {
    id: "ai-coding-tools",
    label: { en: "AI Coding Tools", ko: "AI 코딩 도구" },
    items: ["Claude Code", "Codex", "Cursor"],
  },
];

export const ui = {
  en: {
    eyebrow: "Full-stack Engineer · Applied AI · Seoul, South Korea",
    headline:
      "I turn real operational problems into deployed software and AI systems.",
    description:
      "Full-stack Engineer specializing in Applied AI and end-to-end product execution—from commercial LMS (Mua Class) billing and workflows to Quest-On (4 universities, 441 attempts), DashPi/AIGO (Minister's Award), and campus ops used by ~400 students/semester.",
    availability:
      "Interested in Full-stack Engineering, Product Engineering, Applied AI, and AX opportunities.",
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
      "Use Claude Code, Codex, and Cursor to accelerate implementation and review while retaining explicit test, diff-review, and acceptance criteria.",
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
      "I’m interested in Full-stack Engineering, Product Engineering, Applied AI, and AX opportunities.",
    emailMe: "Email me",
    viewGithub: "View GitHub",
    viewLinkedin: "View LinkedIn",
    skipToContent: "Skip to content",
    navAria: "Primary",
    languageEn: "English",
    languageKo: "한국어",
  },
  ko: {
    eyebrow: "풀스택 개발자 · Applied AI · 대한민국 서울",
    headline:
      "현장의 운영 문제를 실제 배포 가능한 소프트웨어와 AI 시스템으로 해결합니다.",
    description:
      "상용 LMS(무아클래스) 결제·운영 시스템 개발부터 4개 대학 실전 시험에서 운영된 AI 평가 SaaS(Quest-On), 장관상·대상 수상 AI 사고분석 플랫폼(DashPi/AIGO), 학기당 약 400명이 사용하는 캠퍼스 운영 시스템까지 끝까지 책임집니다.",
    availability:
      "풀스택 엔지니어, 프로덕트 엔지니어, Applied AI·AX 직무를 중심으로 기회를 찾고 있습니다.",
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
      "Claude Code·Codex·Cursor로 구현·리뷰를 가속하되, 테스트·diff 검토·수락 기준은 명시적으로 유지합니다.",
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
      "현장의 문제를 실제 작동하는 소프트웨어와 AI 제품으로 바꾸는 엔지니어를 찾고 있나요?",
    contactBody:
      "풀스택 엔지니어, 프로덕트 엔지니어, Applied AI·AX 직무를 중심으로 기회를 찾고 있습니다.",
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
      "Full-stack Engineer specializing in Applied AI and end-to-end product execution. Built and operated production systems spanning commercial LMS (Mua Class) billing and workflows, a university AI assessment SaaS (Quest-On; 4 universities, 441 live attempts, ~80% grading reduction), a Minister's Award-winning AI dashcam analysis platform (DashPi/AIGO), and a campus operations system used by ~400 students per semester. Core stack: TypeScript/Next.js, Python, PostgreSQL/Supabase, and production LLM systems.",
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
      "현장의 운영 문제를 실제 배포 가능한 소프트웨어와 AI 시스템으로 해결하는 풀스택 개발자입니다. 상용 LMS(무아클래스) 결제·운영 시스템 개발부터 4개 대학 실전 시험에서 운영된 AI 평가 SaaS(Quest-On), 장관상·대상 수상 AI 사고분석 플랫폼(DashPi/AIGO), 학기당 약 400명이 사용하는 캠퍼스 운영 시스템까지 문제 정의–설계·구현–AI 통합–실서비스 운영을 끝까지 책임져 왔습니다. TypeScript/Next.js, Python, PostgreSQL/Supabase, LLM 응용 시스템을 주력으로 다룹니다.",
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
