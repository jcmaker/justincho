import { METRICS } from "./shared";
import type { ProjectCaseStudy } from "./types";

export const projects: ProjectCaseStudy[] = [
  {
    slug: "quest-on",
    featured: true,
    name: { en: "Quest-On", ko: "Quest-On" },
    status: "production",
    category: {
      en: "AI assessment SaaS",
      ko: "AI 평가 SaaS",
    },
    oneLine: {
      en: "AI assessment SaaS deployed in live university exams",
      ko: "대학 실제 시험에 배포된 AI 평가 SaaS",
    },
    summary: {
      en: "End-to-end AI assessment product for instructors and students—from exam authoring and live sessions to rubric-based AI evaluation and result review.",
      ko: "시험 생성·응시·루브릭 기반 AI 평가·결과 확인까지, 교수자와 학생이 실제 시험 환경에서 사용하는 AI 평가 제품입니다.",
    },
    timeline: {
      en: "Aug 2025 – Present · Core E2E < 1 mo · hardened ~3 mo",
      ko: "2025.08 – 현재 · 한 달 이내 핵심 E2E · 약 3개월 고도화",
    },
    phases: [
      {
        title: {
          en: "Core Build",
          ko: "Core Build",
        },
        when: {
          en: "Within one month",
          ko: "한 달 이내",
        },
        body: {
          en: "Shipped the core E2E flow—exam authoring → sit-down exams → AI evaluation → result review—and began initial validation.",
          ko: "시험 생성 → 응시 → AI 평가 → 결과 확인까지 핵심 E2E 플로우를 구현하고 초기 검증을 시작했습니다.",
        },
      },
      {
        title: {
          en: "Production Hardening",
          ko: "Production Hardening",
        },
        when: {
          en: "About three months",
          ko: "약 3개월",
        },
        body: {
          en: "Hardened role-based access, assessment structure, data flows, rubric-based evaluation, and operations features for live exam use.",
          ko: "실제 시험 운영을 위해 역할 기반 권한, 평가 구조, 데이터 흐름, 루브릭 기반 평가와 운영 기능을 고도화했습니다.",
        },
      },
      {
        title: {
          en: "Live Operation",
          ko: "Live Operation",
        },
        when: {
          en: "After hardening",
          ko: "고도화 이후",
        },
        body: {
          en: "Operated the finished product in live university exam environments and incorporated instructor and user feedback.",
          ko: "완성된 제품을 실제 대학 시험 환경에서 운영하고 교수자·사용자 피드백을 반영했습니다.",
        },
      },
      {
        title: {
          en: "Measured Outcome",
          ko: "Measured Outcome",
        },
        when: {
          en: "Live exams",
          ko: "실제 시험 운영",
        },
        body: {
          en: "Automated rubric evaluation cut grading work from about 10 hours to about 2 hours.",
          ko: "자동 루브릭 평가를 통해 채점 업무를 약 10시간에서 2시간으로 줄였습니다.",
        },
      },
    ],
    team: {
      en: "Student founding team — Justin owned product engineering; business-development co-founder owned outreach and commercial ops",
      ko: "학생 창업팀 — Justin이 제품 엔지니어링을 담당하고, 사업개발 공동창업자가 아웃리치·커머셜 운영을 담당",
    },
    role: {
      en: "Co-Founder & Lead Product Engineer",
      ko: "공동창업자 · 리드 프로덕트 엔지니어",
    },
    ownership: [
      {
        en: "Translated academic assessment workflows into product requirements, data models, and shippable features",
        ko: "대학 평가 운영 흐름을 제품 요구사항·데이터 모델·출시 가능한 기능으로 구체화",
      },
      {
        en: "Designed and implemented frontend, backend, permissions, exam flow, and AI evaluation paths",
        ko: "프론트엔드·백엔드·권한·시험 흐름·AI 평가 경로를 설계하고 구현",
      },
      {
        en: "Owned deployment and live-exam operations support",
        ko: "배포와 라이브 시험 운영 지원을 담당",
      },
      {
        en: "Made technical decisions on auth, data, and LLM application architecture",
        ko: "인증·데이터·LLM 응용 아키텍처에 대한 기술 의사결정",
      },
    ],
    users: [
      {
        en: "Instructors authoring exams and reviewing results",
        ko: "시험을 만들고 결과를 검토하는 교수자",
      },
      {
        en: "TAs supporting exam operations",
        ko: "시험 운영을 지원하는 조교",
      },
      {
        en: "Students taking live assessments",
        ko: "실제 시험에 응시하는 학생",
      },
    ],
    context: {
      en: "Instructors grading open-ended answers that require reasoning spend too much time, and criteria can drift between graders. Live exams also need permissions, session state, and reliable result handling—not just a demo chatbot.",
      ko: "사고 과정과 논리적 추론이 필요한 서술형 답안은 채점에 시간이 많이 들고, 평가 기준이 사람마다 흔들릴 수 있습니다. 실제 시험에는 권한·응시 상태·결과 관리가 필요해 데모 챗봇만으로는 부족합니다.",
    },
    problem: {
      en: "Grading open-ended reasoning is slow and inconsistent, and instructors struggle to give timely feedback while still running a trustworthy exam workflow.",
      ko: "서술형·사고력 기반 답안 채점은 느리고 기준이 흔들리기 쉬우며, 신뢰할 수 있는 시험 운영과 빠른 피드백을 동시에 맞추기 어렵습니다.",
    },
    constraints: [
      {
        en: "Must work in real academic exam conditions, not only demos",
        ko: "데모가 아니라 실제 대학 시험 환경에서 동작해야 함",
      },
      {
        en: "Role-based access for instructors, TAs, and students",
        ko: "교수·조교·학생 역할 기반 권한이 필요",
      },
      {
        en: "Rubric-aligned evaluation and reviewable results",
        ko: "루브릭에 정렬된 평가와 검토 가능한 결과",
      },
      {
        en: "Small founding team — product engineering owned end-to-end by Justin",
        ko: "소규모 창업팀 — 제품 엔지니어링은 Justin이 E2E로 담당",
      },
    ],
    discovery: [
      {
        en: "Partnered with the business-development co-founder, who gathered instructor interviews and adoption requirements",
        ko: "교수자 인터뷰와 도입 요구사항을 수집한 사업개발 공동창업자와 협업",
      },
      {
        en: "Converted those field requirements into exam authoring, session, evaluation, and review features",
        ko: "현장 요구사항을 시험 생성·응시·평가·결과 확인 기능으로 전환",
      },
    ],
    solution: {
      en: "Built a production assessment SaaS covering exam creation, student sessions, role-based access, rubric-based AI evaluation, and instructor review—so grading support sits inside the real exam workflow.",
      ko: "시험 생성, 학생 응시, 역할 기반 권한, 루브릭 기반 AI 평가, 교수자 검토까지 포함한 평가 SaaS를 구축해, 채점 지원이 실제 시험 운영 흐름 안에 있도록 만들었습니다.",
    },
    architecture: {
      summary: {
        en: "Next.js application on Vercel with PostgreSQL via Supabase, Clerk authentication, Prisma-backed data access, and OpenAI-powered evaluation/feedback flows.",
        ko: "Vercel의 Next.js 앱, Supabase PostgreSQL, Clerk 인증, Prisma 기반 데이터 접근, OpenAI 기반 평가·피드백 흐름으로 구성됩니다.",
      },
      components: [
        {
          en: "Exam authoring and session management UI",
          ko: "시험 생성·세션 관리 UI",
        },
        {
          en: "Role-aware authentication and access control",
          ko: "역할 인지형 인증·접근 제어",
        },
        {
          en: "Submission and result data model on PostgreSQL",
          ko: "PostgreSQL 기반 제출·결과 데이터 모델",
        },
        {
          en: "Rubric-based AI evaluation across chat and answer stages",
          ko: "채팅·답안 단계에 걸친 루브릭 기반 AI 평가",
        },
        {
          en: "Instructor review and feedback surfaces",
          ko: "교수자 검토·피드백 화면",
        },
      ],
    },
    decisions: [
      {
        title: {
          en: "Productize the full exam workflow",
          ko: "시험 운영 전체 흐름을 제품화",
        },
        context: {
          en: "A grading demo alone would not survive live academic use.",
          ko: "채점 데모만으로는 실제 시험 운영을 버티기 어려웠습니다.",
        },
        decision: {
          en: "Ship authoring, permissions, sessions, evaluation, and review as one system.",
          ko: "시험 생성·권한·응시·평가·검토를 하나의 시스템으로 출시했습니다.",
        },
        tradeoff: {
          en: "Broader scope slowed polish on secondary features, but made real exams possible.",
          ko: "부수 기능 완성도는 느려졌지만, 실제 시험 운영이 가능해졌습니다.",
        },
      },
      {
        title: {
          en: "Rubric-grounded AI evaluation",
          ko: "루브릭에 근거한 AI 평가",
        },
        context: {
          en: "Open-ended answers need consistent criteria instructors can inspect.",
          ko: "서술형 답안은 교수자가 확인할 수 있는 일관된 기준이 필요합니다.",
        },
        decision: {
          en: "Bind AI scoring/feedback to instructor-defined rubric areas and keep results reviewable.",
          ko: "AI 채점·피드백을 교수자가 정의한 루브릭 영역에 묶고, 결과를 검토 가능하게 유지했습니다.",
        },
        tradeoff: {
          en: "More authoring work for instructors, higher trust in outputs.",
          ko: "교수자 작성 부담은 늘지만 결과 신뢰도는 높아집니다.",
        },
      },
      {
        title: {
          en: "OpenAI API application layer (not research training)",
          ko: "연구용 학습이 아닌 OpenAI API 응용 계층",
        },
        context: {
          en: "The goal was a deployable assessment product, not a foundation-model research stack.",
          ko: "목표는 파운데이션 모델 연구가 아니라 배포 가능한 평가 제품이었습니다.",
        },
        decision: {
          en: "Use LLM APIs inside a product workflow with structured prompts and stored results.",
          ko: "구조화된 프롬프트와 결과 저장을 갖춘 제품 워크플로 안에서 LLM API를 사용했습니다.",
        },
        tradeoff: {
          en: "Less custom model control; faster path to production value.",
          ko: "커스텀 모델 제어는 줄고, 프로덕션 가치에 더 빨리 도달합니다.",
        },
      },
    ],
    deployment: {
      en: "Operated the platform during live academic exams—preparing sessions and permissions beforehand, monitoring during exams, and reviewing results afterward with instructors.",
      ko: "시험 전 세션·권한을 준비하고, 시험 중 상태를 확인하며, 종료 후 교수자와 결과를 검토하는 방식으로 실제 대학 시험 환경에서 플랫폼을 운영했습니다.",
    },
    operations: [
      {
        en: "Pre-exam setup for accounts, roles, and exam configuration",
        ko: "시험 전 계정·역할·시험 설정 준비",
      },
      {
        en: "Live-session checks during academic exams",
        ko: "라이브 시험 중 세션 상태 확인",
      },
      {
        en: "Post-exam result review and iteration on repeated needs",
        ko: "시험 후 결과 검토와 반복 요구사항 개선",
      },
    ],
    impact: [
      {
        value: METRICS.coreE2eWindow,
        label: {
          en: "Core E2E flow shipped",
          ko: "핵심 E2E 플로우 구현",
        },
        scope: "individual",
      },
      {
        value: METRICS.gradingReductionPercent,
        label: {
          en: "Grading workload reduced",
          ko: "채점 업무 감소",
        },
        scope: "product",
      },
      {
        value: METRICS.academicPilots,
        label: {
          en: "Universities in pilot operation",
          ko: "파일럿 운영 대학",
        },
        scope: "team",
      },
    ],
    lessons: [
      {
        en: "Field requirements from BD outreach only become product value after they are turned into permissions, flows, and reviewable outputs.",
        ko: "사업개발이 가져온 현장 요구는 권한·흐름·검토 가능한 결과물로 바뀌어야 제품 가치가 됩니다.",
      },
      {
        en: "For assessment products, trust comes from rubric alignment and instructor control—not from sounding smart.",
        ko: "평가 제품의 신뢰는 똑똑해 보이는 문장보다 루브릭 정렬과 교수자 통제에서 옵니다.",
      },
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Clerk",
      "Prisma",
      "OpenAI API",
      "Vercel",
    ],
    cardTechnologies: [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "OpenAI API",
      "Clerk",
    ],
    screenshots: [
      {
        src: "/projects/quest-on.webp",
        alt: {
          en: "Quest-On product landing screen",
          ko: "Quest-On 제품 랜딩 화면",
        },
        caption: {
          en: "Live product surface (public marketing/login entry).",
          ko: "라이브 제품 진입 화면(공개 마케팅/로그인).",
        },
      },
    ],
    links: {
      live: "https://quest-on.app",
      github: "https://github.com/jcmaker/quest-on",
    },
  },
  {
    slug: "printer",
    featured: true,
    name: {
      en: "3D Printer Management System",
      ko: "3D 프린터 관리 시스템",
    },
    status: "production",
    category: {
      en: "Campus operations",
      ko: "캠퍼스 운영",
    },
    oneLine: {
      en: "Campus operations system used by ~400 students per semester",
      ko: "학기당 약 400명이 사용하는 캠퍼스 운영 시스템",
    },
    summary: {
      en: "Internal operations software for department 3D printers—real-time status, queues, usage records, and staff/professor dashboards.",
      ko: "학과 3D 프린터를 위한 내부 운영 소프트웨어로, 실시간 상태·대기열·이용 기록·조교/교수 대시보드를 제공합니다.",
    },
    timeline: {
      en: "Deployed for department use across semesters",
      ko: "학기 단위로 학과에서 사용",
    },
    role: {
      en: "Full-stack builder (solo)",
      ko: "풀스택 단독 개발",
    },
    ownership: [
      {
        en: "Scoped the operational problem with students and staff stakeholders",
        ko: "학생·운영 이해관계자와 함께 운영 문제의 범위를 정의",
      },
      {
        en: "Implemented reservation/status visibility, queue, and dashboard flows",
        ko: "예약·상태 가시성·대기열·대시보드 흐름 구현",
      },
      {
        en: "Shipped and maintained the system in real semester use",
        ko: "실제 학기 사용 환경에 배포하고 유지",
      },
    ],
    users: [
      {
        en: "Students reserving and using printers",
        ko: "프린터를 예약·사용하는 학생",
      },
      {
        en: "TAs and operators managing availability and incidents",
        ko: "가용성과 이슈를 관리하는 조교·운영자",
      },
      {
        en: "Professors reviewing usage and operational status",
        ko: "이용 현황과 운영 상태를 확인하는 교수자",
      },
    ],
    context: {
      en: "Printers were used without reliable logging, so staff lacked real-time visibility into availability, queues, and issues.",
      ko: "프린터 이용이 제대로 기록되지 않아, 운영 측은 가용성·대기열·이슈를 실시간으로 파악하기 어려웠습니다.",
    },
    problem: {
      en: "Students used printers without proper logging, and staff lacked real-time visibility and issue tracking.",
      ko: "학생들이 로그를 제대로 남기지 않고 사용해 기록이 부정확했고, 운영 측은 실시간 현황/이슈를 파악하기 어려웠습니다.",
    },
    constraints: [
      {
        en: "Had to fit existing department workflows",
        ko: "기존 학과 운영 흐름에 맞아야 함",
      },
      {
        en: "Needed low-friction student UX or people would bypass logging",
        ko: "기록이 번거로우면 우회되므로 학생 UX 마찰을 낮춰야 함",
      },
    ],
    solution: {
      en: "Built a web operations system with live status, queueing, usage records, and dashboards for staff and professors.",
      ko: "실시간 상태, 대기열, 이용 기록, 조교·교수 대시보드를 갖춘 웹 운영 시스템을 구축했습니다.",
    },
    architecture: {
      summary: {
        en: "React/Next.js web app focused on operational visibility rather than heavy analytics.",
        ko: "무거운 분석보다 운영 가시성에 초점을 둔 React/Next.js 웹앱입니다.",
      },
      components: [
        { en: "Student reservation / status views", ko: "학생 예약·상태 화면" },
        { en: "Queue and availability tracking", ko: "대기열·가용성 추적" },
        { en: "Operator / professor dashboard", ko: "운영자·교수 대시보드" },
      ],
    },
    decisions: [
      {
        title: {
          en: "Optimize for accountability, not novelty",
          ko: "참신함보다 책임 추적 가능성",
        },
        context: {
          en: "The pain was missing records and unclear ownership of machines.",
          ko: "핵심 문제는 기록 누락과 기기 사용 책임의 불명확함이었습니다.",
        },
        decision: {
          en: "Prioritize status, queue, and usage history over secondary features.",
          ko: "부가 기능보다 상태·대기열·이용 이력을 우선했습니다.",
        },
        tradeoff: {
          en: "Fewer ‘smart’ features; stronger operational reliability.",
          ko: "화려한 기능은 줄고 운영 신뢰성은 올라갑니다.",
        },
      },
    ],
    deployment: {
      en: "Used by approximately 400 students per semester in department operations.",
      ko: "학과 운영에서 학기당 약 400명이 사용합니다.",
    },
    impact: [
      {
        value: METRICS.printerStudentsPerSemester,
        label: {
          en: "Students per semester",
          ko: "학기당 이용 학생 수",
        },
        scope: "product",
      },
    ],
    lessons: [
      {
        en: "Internal tools win when they reduce operational ambiguity for multiple stakeholders at once.",
        ko: "내부 툴은 여러 이해관계자의 운영 모호함을 한꺼번에 줄일 때 채택됩니다.",
      },
    ],
    technologies: ["React", "Next.js", "Tailwind CSS"],
    cardTechnologies: ["Next.js", "React", "Tailwind CSS"],
    screenshots: [
      {
        src: "/projects/printer.webp",
        alt: {
          en: "3D printer operations dashboard",
          ko: "3D 프린터 운영 대시보드",
        },
      },
    ],
    links: {
      live: "https://design3dprinter.vercel.app/",
      github: "https://github.com/jcmaker/design3dprinter",
    },
  },
  {
    slug: "gtec-board",
    featured: true,
    name: { en: "GTEC Board", ko: "GTEC Board" },
    status: "beta",
    category: {
      en: "AI-assisted project operations",
      ko: "AI 보조 프로젝트 운영",
    },
    oneLine: {
      en: "AI-assisted project management platform for campus and product teams",
      ko: "캠퍼스·제품 팀을 위한 AI 보조 프로젝트 관리 플랫폼",
    },
    summary: {
      en: "Real-time multi-tenant issue tracker with keyboard-first workflows and a workspace-scoped AI agent for create/search/summarize tasks.",
      ko: "키보드 중심 워크플로와 워크스페이스 범위 AI 에이전트(생성·검색·요약)를 갖춘 실시간 멀티테넌트 이슈 트래커입니다.",
    },
    role: {
      en: "Built end-to-end (full-stack + AI integration)",
      ko: "풀스택 + AI 통합 E2E 구축",
    },
    ownership: [
      {
        en: "Implemented teams, projects, cycles, boards, and real-time sync",
        ko: "팀·프로젝트·사이클·보드·실시간 동기화 구현",
      },
      {
        en: "Integrated Clerk org auth/billing and Convex backend",
        ko: "Clerk 조직 인증/결제와 Convex 백엔드 연동",
      },
      {
        en: "Built an org-scoped AI agent with Vercel AI SDK + OpenAI",
        ko: "Vercel AI SDK + OpenAI로 조직 범위 AI 에이전트 구축",
      },
    ],
    users: [
      {
        en: "Campus and product teams organizing work into teams, projects, and cycles",
        ko: "팀·프로젝트·사이클로 업무를 관리하는 캠퍼스·제품 팀",
      },
    ],
    context: {
      en: "Small teams need fast issue ops with live collaboration, without losing workspace boundaries when AI assists.",
      ko: "소규모 팀은 빠른 이슈 운영과 실시간 협업이 필요하지만, AI가 도와도 워크스페이스 경계를 넘으면 안 됩니다.",
    },
    problem: {
      en: "Product and campus teams need a fast, keyboard-first tracker—and an AI agent that handles busywork without leaving the workspace.",
      ko: "제품·캠퍼스 팀에는 빠르고 키보드 중심인 트래커와, 워크스페이스를 벗어나지 않고 잡무를 처리하는 AI 에이전트가 필요합니다.",
    },
    constraints: [
      {
        en: "Multi-tenant org boundaries must be enforced for AI actions",
        ko: "AI 동작에도 멀티테넌트 조직 경계가 강제되어야 함",
      },
      {
        en: "Real-time collaboration is a core requirement",
        ko: "실시간 협업이 핵심 요구사항",
      },
    ],
    solution: {
      en: "Shipped a Convex-backed real-time tracker with Clerk orgs, command palette, kanban/cycles, PWA packaging, and a workspace-aware AI agent.",
      ko: "Convex 기반 실시간 트래커에 Clerk 조직, 커맨드 팔레트, 칸반/사이클, PWA, 워크스페이스 인지형 AI 에이전트를 담아 출시했습니다.",
    },
    architecture: {
      summary: {
        en: "Next.js frontend, Convex real-time backend, Clerk auth/billing webhooks, OpenAI tools for org-scoped agent actions.",
        ko: "Next.js 프론트, Convex 실시간 백엔드, Clerk 인증/결제 웹훅, 조직 범위 에이전트 액션용 OpenAI 도구.",
      },
      components: [
        {
          en: "Issues, projects, cycles, presence",
          ko: "이슈·프로젝트·사이클·프레즌스",
        },
        { en: "Clerk org + billing sync", ko: "Clerk 조직·결제 동기화" },
        {
          en: "Workspace-scoped AI agent tools",
          ko: "워크스페이스 범위 AI 에이전트 도구",
        },
      ],
    },
    decisions: [
      {
        title: { en: "Org-scoped AI only", ko: "조직 범위 AI만 허용" },
        context: {
          en: "An agent that can see other workspaces is unacceptable.",
          ko: "다른 워크스페이스를 볼 수 있는 에이전트는 허용할 수 없습니다.",
        },
        decision: {
          en: "Constrain create/search/summarize tools to the active organization.",
          ko: "생성·검색·요약 도구를 현재 조직으로 제한했습니다.",
        },
        tradeoff: {
          en: "Less ‘magic’ cross-workspace help; safer multi-tenant behavior.",
          ko: "워크스페이스를 넘는 마법 같은 도움은 줄고, 멀티테넌트 안전성은 올라갑니다.",
        },
      },
    ],
    deployment: {
      en: "Publicly deployed at gtec-board.org. Source repository is private.",
      ko: "gtec-board.org에 공개 배포. 소스 저장소는 private입니다.",
    },
    impact: [
      {
        value: "Live",
        label: {
          en: "Deployed multi-tenant beta with AI agent",
          ko: "AI 에이전트 포함 멀티테넌트 베타 배포",
        },
        scope: "individual",
      },
    ],
    lessons: [
      {
        en: "AI features are only product-ready when tenancy and permissions are first-class.",
        ko: "테넌시와 권한이 1급 시민이 될 때 AI 기능이 제품 수준이 됩니다.",
      },
    ],
    technologies: [
      "Next.js",
      "Convex",
      "Clerk",
      "Vercel AI SDK",
      "OpenAI API",
      "Tailwind CSS",
      "PWA",
    ],
    cardTechnologies: ["Next.js", "Convex", "Clerk", "Vercel AI SDK"],
    screenshots: [
      {
        src: "/projects/gtec-board.webp",
        alt: {
          en: "GTEC Board issue tracker interface",
          ko: "GTEC Board 이슈 트래커 인터페이스",
        },
      },
    ],
    links: {
      live: "https://gtec-board.org/",
    },
  },
  {
    slug: "prd-maker",
    featured: true,
    name: { en: "PRD Maker", ko: "PRD Maker" },
    status: "open-source",
    category: {
      en: "Open-source AI workflow tool",
      ko: "오픈소스 AI 워크플로 도구",
    },
    oneLine: {
      en: "Open-source workflow tool for AI coding agents",
      ko: "AI 코딩 에이전트를 위한 오픈소스 워크플로 도구",
    },
    summary: {
      en: "Interview-driven PRD generator that produces an executable PRD.md for Claude Code, Codex, and agent skills—plus a structure linter.",
      ko: "짧은 인터뷰로 실행 가능한 PRD.md를 만들고, Claude Code·Codex·Agent Skills에서 쓰며 구조 린터로 검증하는 오픈소스입니다.",
    },
    role: {
      en: "Author & maintainer",
      ko: "제작 · 유지보수",
    },
    ownership: [
      {
        en: "Designed the adaptive interview and agent-oriented PRD template",
        ko: "적응형 인터뷰와 에이전트 지향 PRD 템플릿 설계",
      },
      {
        en: "Shipped Claude Code / Codex plugin paths and validation script",
        ko: "Claude Code / Codex 플러그인 경로와 검증 스크립트 제공",
      },
    ],
    users: [
      {
        en: "Builders who need agent-executable requirements without guessing",
        ko: "추측 없이 에이전트가 실행할 요구사항이 필요한 빌더",
      },
    ],
    context: {
      en: "Vague prompts make coding agents fail confidently. A good agent PRD needs explicit non-goals, verifiable acceptance criteria, and phased scope.",
      ko: "모호한 지시로 코딩 에이전트는 그럴듯하게 실패합니다. 에이전트용 PRD에는 명시적 non-goal, 검증 가능한 수락 기준, 단계적 범위가 필요합니다.",
    },
    problem: {
      en: "People struggle to turn a rough idea into a PRD that AI coding agents can execute reliably.",
      ko: "거친 아이디어를 AI 코딩 에이전트가 안정적으로 실행할 PRD로 바꾸기 어렵습니다.",
    },
    constraints: [
      {
        en: "Keep output pure markdown with minimal dependencies",
        ko: "순수 마크다운 출력과 최소 의존성 유지",
      },
      {
        en: "Work for non-developers as well as engineers",
        ko: "비개발자와 엔지니어 모두 사용 가능해야 함",
      },
    ],
    solution: {
      en: "An interview flow that adapts depth to the user, writes PRD.md, and lints structure for agent-ready requirements.",
      ko: "사용자 경험에 맞춰 질문 깊이를 조절하는 인터뷰로 PRD.md를 작성하고, 에이전트용 구조를 린트합니다.",
    },
    decisions: [
      {
        title: {
          en: "Optimize for agent execution, not slide decks",
          ko: "슬라이드가 아니라 에이전트 실행을 최적화",
        },
        context: {
          en: "Traditional PRDs leave gaps humans fill; agents fill them incorrectly.",
          ko: "전통적 PRD는 사람이 메우던 빈틈을 남기고, 에이전트는 그 빈틈을 잘못 메웁니다.",
        },
        decision: {
          en: "Enforce non-goals, phased scope, and machine-checkable acceptance criteria.",
          ko: "non-goal, 단계적 범위, 기계 검증 가능한 수락 기준을 강제했습니다.",
        },
        tradeoff: {
          en: "Stricter template; higher upfront interview effort.",
          ko: "템플릿은 엄격해지고, 인터뷰 초반 노력은 늘어납니다.",
        },
      },
    ],
    deployment: {
      en: `Open source on GitHub (${METRICS.prdMakerStars} stars, ${METRICS.prdMakerForks} forks as of 2026-08-06).`,
      ko: `GitHub 오픈소스 (2026-08-06 기준 스타 ${METRICS.prdMakerStars}, 포크 ${METRICS.prdMakerForks}).`,
    },
    impact: [
      {
        value: String(METRICS.prdMakerStars),
        label: {
          en: "GitHub stars (snapshot)",
          ko: "GitHub 스타 (조회 시점)",
        },
        scope: "product",
      },
    ],
    technologies: [
      "Python",
      "Markdown",
      "Claude Code Plugin",
      "Codex Plugin",
      "Agent Skills",
    ],
    cardTechnologies: ["Python", "Markdown", "Claude Code", "Codex"],
    screenshots: [
      {
        src: "/projects/prd-maker.webp",
        alt: {
          en: "PRD Maker GitHub repository overview",
          ko: "PRD Maker GitHub 저장소 개요",
        },
      },
    ],
    links: {
      github: "https://github.com/jcmaker/prd-maker",
    },
  },
  {
    slug: "clear-box",
    featured: false,
    lab: true,
    name: { en: "Clear Box / DashPi", ko: "Clear Box / DashPi" },
    status: "in-progress",
    category: {
      en: "Embedded AI exploration",
      ko: "임베디드 AI 실험",
    },
    oneLine: {
      en: "Offline-first Raspberry Pi accident-analysis system",
      ko: "오프라인 우선 Raspberry Pi 사고 분석 시스템",
    },
    summary: {
      en: "In-progress capstone/exploration: Raspberry Pi 5 + Camera Module captures incident windows, runs YOLO + ByteTrack, and builds an evidence timeline/report. Legal fault judgment is out of scope.",
      ko: "진행 중 캡스톤/탐색: Raspberry Pi 5 + Camera Module로 사고 구간을 저장하고 YOLO + ByteTrack으로 분석해 증거 타임라인·보고서를 구성합니다. 법적 과실 판단은 범위 밖입니다.",
    },
    role: {
      en: "Team contributor / product & systems exploration",
      ko: "팀 기여자 · 제품·시스템 탐색",
    },
    ownership: [
      {
        en: "Exploring on-device capture, detection/tracking, and report structuring",
        ko: "온디바이스 캡처·탐지/추적·보고서 구조화 탐색",
      },
    ],
    users: [
      {
        en: "Drivers needing structured post-incident information (target users)",
        ko: "사고 직후 구조화된 정보가 필요한 운전자 (목표 사용자)",
      },
    ],
    context: {
      en: "Conventional dashcams store video but leave distressed drivers to interpret raw footage alone.",
      ko: "기존 블랙박스는 영상을 저장하지만, 당황한 운전자가 원본 영상을 스스로 해석해야 합니다.",
    },
    problem: {
      en: "Post-accident response needs structured evidence timelines—not only raw video—and must avoid pretending to decide legal fault.",
      ko: "사고 직후 대응에는 원본 영상만이 아니라 구조화된 증거 타임라인이 필요하며, 법적 과실을 단정하면 안 됩니다.",
    },
    constraints: [
      {
        en: "Offline-first / edge hardware limits",
        ko: "오프라인 우선 · 엣지 하드웨어 제약",
      },
      {
        en: "Explicitly out of scope: legal fault determination",
        ko: "법적 과실 판정은 명시적 범위 밖",
      },
      {
        en: "Still in progress — not a production deployment claim",
        ko: "진행 중 — 프로덕션 배포 성과로 주장하지 않음",
      },
    ],
    solution: {
      en: "Prototype pipeline: ring-buffer capture → event trigger → YOLO detection → ByteTrack → timeline/report generation on Raspberry Pi.",
      ko: "프로토타입 파이프라인: 링버퍼 녹화 → 이벤트 트리거 → YOLO 탐지 → ByteTrack → Raspberry Pi에서 타임라인/보고서 생성.",
    },
    decisions: [
      {
        title: {
          en: "Assistance report, not verdict",
          ko: "판결이 아니라 보조 보고서",
        },
        context: {
          en: "Overclaiming legal judgment would be harmful and inaccurate.",
          ko: "법적 판단을 과장하면 해롭고 부정확합니다.",
        },
        decision: {
          en: "Position as evidence structuring and response assistance only.",
          ko: "증거 구조화와 초기 대응 보조로만 포지셔닝합니다.",
        },
        tradeoff: {
          en: "Narrower marketing claim; clearer ethical boundary.",
          ko: "마케팅 주장은 좁아지지만 윤리적 경계는 명확해집니다.",
        },
      },
    ],
    impact: [
      {
        value: "WIP",
        label: {
          en: "In progress — not production impact",
          ko: "진행 중 — 프로덕션 성과 아님",
        },
        scope: "individual",
      },
    ],
    technologies: [
      "Raspberry Pi 5",
      "Camera Module 3",
      "YOLO",
      "ByteTrack",
      "Python",
    ],
    cardTechnologies: ["Raspberry Pi", "YOLO", "ByteTrack"],
    screenshots: [],
    links: {
      github: "https://github.com/jcmaker/DashPi",
    },
  },
  {
    slug: "persona-engine",
    featured: false,
    additional: true,
    name: { en: "Persona Engine", ko: "Persona Engine" },
    status: "archived",
    category: { en: "Experiment", ko: "실험" },
    oneLine: {
      en: "Dockerized AI persona stack with a 3D frontend",
      ko: "3D 프론트엔드를 포함한 도커 기반 AI 페르소나 스택",
    },
    summary: {
      en: "Reproducible FastAPI + Postgres + React Three Fiber stack for persona experiments.",
      ko: "페르소나 실험을 위한 FastAPI + Postgres + React Three Fiber 재현 스택.",
    },
    role: {
      en: "Built end-to-end",
      ko: "E2E 구축",
    },
    ownership: [
      {
        en: "Containerized backend, database, and 3D frontend",
        ko: "백엔드·DB·3D 프론트 컨테이너화",
      },
    ],
    users: [
      {
        en: "Developers experimenting with AI personas",
        ko: "AI 페르소나를 실험하는 개발자",
      },
    ],
    context: {
      en: "Needed a self-hostable persona stack instead of a one-off notebook demo.",
      ko: "일회성 노트북 데모가 아니라 셀프호스팅 가능한 페르소나 스택이 필요했습니다.",
    },
    problem: {
      en: "Wiring model backend, database, and 3D UI into one reproducible stack is tedious.",
      ko: "모델 백엔드·DB·3D UI를 하나의 재현 가능한 스택으로 묶기 번거롭습니다.",
    },
    constraints: [
      {
        en: "Prefer docker-compose reproducibility",
        ko: "docker-compose 재현성 우선",
      },
    ],
    solution: {
      en: "Single compose stack: FastAPI, Postgres, React/Three.js, nginx.",
      ko: "FastAPI, Postgres, React/Three.js, nginx를 하나의 compose 스택으로 구성.",
    },
    decisions: [],
    impact: [],
    technologies: ["FastAPI", "PostgreSQL", "React", "Three.js", "Docker"],
    cardTechnologies: ["FastAPI", "Docker", "Three.js"],
    screenshots: [],
    links: {
      github: "https://github.com/jcmaker/persona-engine",
    },
  },
  {
    slug: "esp-motor-control",
    featured: false,
    additional: true,
    name: {
      en: "ESP8266 Motor Web Control",
      ko: "ESP8266 모터 웹 컨트롤",
    },
    status: "archived",
    category: { en: "Embedded", ko: "임베디드" },
    oneLine: {
      en: "Firmware that serves a motor-control web UI over device Wi-Fi",
      ko: "기기 Wi-Fi로 모터 제어 웹 UI를 서빙하는 펌웨어",
    },
    summary: {
      en: "ESP8266 AP-mode firmware with async web server driving DC motors via PWM.",
      ko: "ESP8266 AP 모드 + 비동기 웹서버로 DC 모터를 PWM 제어.",
    },
    role: { en: "Firmware + web UI (solo)", ko: "펌웨어 + 웹 UI 단독" },
    ownership: [
      {
        en: "Implemented AP-mode hosting and PWM control UI",
        ko: "AP 모드 호스팅과 PWM 제어 UI 구현",
      },
    ],
    users: [
      {
        en: "Makers controlling motors over Wi-Fi",
        ko: "Wi-Fi로 모터를 제어하는 메이커",
      },
    ],
    context: {
      en: "Wanted browser-based motor control without a separate router setup.",
      ko: "별도 공유기 없이 브라우저로 모터를 제어하고 싶었습니다.",
    },
    problem: {
      en: "DC motor control usually needs a wired or router-dependent setup.",
      ko: "DC 모터 제어는 보통 유선이거나 공유기 의존 구성이 필요합니다.",
    },
    constraints: [
      { en: "Runs on ESP8266 resource limits", ko: "ESP8266 자원 한계" },
    ],
    solution: {
      en: "Device hosts Wi-Fi AP and serves a control UI for real-time PWM.",
      ko: "기기가 Wi-Fi AP를 띄우고 실시간 PWM 제어 UI를 서빙.",
    },
    decisions: [],
    impact: [],
    technologies: ["C/C++", "ESP8266"],
    cardTechnologies: ["C/C++", "ESP8266"],
    screenshots: [],
    links: {
      github: "https://github.com/jcmaker/esp8266-ap-dc-motor-web-control",
    },
  },
];
