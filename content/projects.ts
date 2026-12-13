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
      en: "AI assessment SaaS operated in live university exams across 4 universities (441 attempts)",
      ko: "4개 대학 실전 시험·과제(누적 441회 응시)에서 운영된 AI 평가 SaaS",
    },
    summary: {
      en: "End-to-end AI assessment platform for instructors and students—from exam authoring, live sessions, and RBAC to human-in-the-loop rubric AI pre-grading and instructor approval.",
      ko: "시험 생성·응시·역할 기반 권한부터 교수자 루브릭 기반 AI 가채점·근거 요약·최종 승인까지 실전 대학 시험 환경에서 운영되는 AI 평가 제품입니다.",
    },
    timeline: {
      en: "Aug 2025 – Present · Core E2E < 1 mo · hardened ~3 mo",
      ko: "2025.08 – 현재 · 1개월 내 핵심 E2E · 약 3개월 실전 고도화",
    },
    phases: [
      {
        title: {
          en: "Core Build",
          ko: "Core Build",
        },
        when: {
          en: "Within one month",
          ko: "1개월 내",
        },
        body: {
          en: "Shipped the core E2E flow—exam authoring → sit-down exams → RBAC → AI rubric pre-grading → instructor approval—for initial validation.",
          ko: "시험 생성 → 응시 → 역할 기반 권한 → AI 루브릭 가채점 → 교수자 확정까지 초기 검증용 핵심 E2E 플로우를 구현했습니다.",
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
          en: "Hardened role-based access, assessment structure, data flows, human-in-the-loop rubric evaluation, and live-exam operations for real university exams.",
          ko: "실전 대학 시험 운영을 위해 역할 기반 권한, 평가 구조, 데이터 흐름, 루브릭 기반 가채점·근거 요약 및 운영 기능을 고도화했습니다.",
        },
      },
      {
        title: {
          en: "Live Operation",
          ko: "Live Operation",
        },
        when: {
          en: "4 universities · 441 attempts",
          ko: "4개 대학 · 누적 441회 응시",
        },
        body: {
          en: "Operated across 4 universities (live exams at Hongik, Dongguk, and Hanyang Universities; coursework at Korea University, including MBA courses) with 3/3 (100%) instructor reuse and same-day incident resolution during a 53-student, 13-question Hanyang midterm.",
          ko: "4개 대학(홍익대·동국대·한양대 실제 시험, 고려대 과제 포함, MBA 수업 포함)에서 누적 441회 응시를 지원하고 교수자 재사용률 3/3(100%)을 기록했습니다. 한양대 53명·13문항 중간고사 당일 장애를 해결하고 피드백을 1일 내 반영했습니다.",
        },
      },
      {
        title: {
          en: "Measured Outcome",
          ko: "Measured Outcome",
        },
        when: {
          en: "Instructor-reported",
          ko: "교수자 후기 기준",
        },
        body: {
          en: "Human-in-the-loop rubric pre-grading and evidence summaries reduced grading effort from ~10 hours to ~2 hours (~80%, Hongik University instructor feedback).",
          ko: "루브릭 기반 AI 가채점과 근거 요약·최종 승인 플로우로 채점 업무를 약 10시간에서 약 2시간으로 단축했습니다(약 80% 절감, 홍익대 교수자 후기 기준).",
        },
      },
    ],
    team: {
      en: "Founding team — Justin owned product engineering, AI evaluation, and live ops; BD co-founder owned university outreach and commercial ops",
      ko: "창업팀 — Justin이 제품 엔지니어링·AI 평가·실전 운영을 담당하고, 사업개발 공동창업자가 대학 아웃리치·커머셜 운영을 담당",
    },
    role: {
      en: "Co-Founder & Lead Product Engineer",
      ko: "공동창업자 · 리드 프로덕트 엔지니어",
    },
    ownership: [
      {
        en: "Translated university assessment workflows into product requirements, data models, and shippable features",
        ko: "대학 서술형·과제 평가 운영 흐름을 제품 요구사항·데이터 모델·출시 기능으로 구조화",
      },
      {
        en: "Designed and implemented frontend, backend, RBAC, exam sessions, and human-in-the-loop AI rubric evaluation",
        ko: "프론트엔드·백엔드·역할 기반 권한·시험 응시·AI 루브릭 가채점 및 교수자 승인 경로 설계·구현",
      },
      {
        en: "Owned deployment and live-exam operations support, including same-day incident resolution and 24-hour iteration",
        ko: "배포와 라이브 시험 운영 지원(당일 장애 해결 및 1일 내 피드백 반영) 담당",
      },
      {
        en: "Mitigated LLM misgrading and prompt-injection risks through rubric grounding, evidence summaries, and mandatory instructor approval",
        ko: "루브릭 정렬·근거 요약·교수자 최종 승인 구조로 LLM 오채점 및 프롬프트 왜곡 리스크 통제",
      },
    ],
    users: [
      {
        en: "University & MBA instructors authoring exams and approving final grades",
        ko: "시험을 출제하고 최종 점수를 확정하는 대학·MBA 교수자",
      },
      {
        en: "TAs supporting live exam operations",
        ko: "실전 시험 운영을 지원하는 조교",
      },
      {
        en: "Students taking live open-ended exams and coursework",
        ko: "실전 서술형 시험과 과제에 응시하는 학생",
      },
    ],
    context: {
      en: "Instructors grading open-ended answers that require reasoning spend too much time, and criteria can drift between graders. Live exams also need permissions, session state, and trustworthy grading controls—not just a demo chatbot.",
      ko: "사고 과정과 논리적 추론이 필요한 서술형 답안은 채점에 시간이 많이 들고 평가 기준이 흔들리기 쉽습니다. 실제 시험에는 권한·응시 상태·오채점 통제가 필요해 데모 챗봇만으로는 부족합니다.",
    },
    problem: {
      en: "Grading open-ended reasoning is slow and inconsistent, and naive LLM grading risks hallucination or prompt injection in high-stakes academic settings.",
      ko: "서술형·사고력 기반 답안 채점은 느리고 일관성을 유지하기 어려우며, 단순 LLM 자동 채점은 대학 시험 환경에서 오채점·프롬프트 왜곡 위험이 큽니다.",
    },
    constraints: [
      {
        en: "Must survive live academic exam conditions across multiple universities and MBA classes",
        ko: "여러 대학과 MBA 수업의 실제 시험 환경에서 안정적으로 동작해야 함",
      },
      {
        en: "Role-based access for instructors, TAs, and students",
        ko: "교수·조교·학생 역할 기반 권한 제어 필수",
      },
      {
        en: "Mitigate LLM misgrading and prompt-injection risks while keeping instructors in control",
        ko: "LLM 오채점·프롬프트 왜곡 리스크를 통제하고 교수자 최종 통제권 유지",
      },
      {
        en: "Small founding team — product engineering owned end-to-end by Justin",
        ko: "소규모 창업팀 — 제품 엔지니어링은 Justin이 E2E로 담당",
      },
    ],
    discovery: [
      {
        en: "Partnered with the business-development co-founder, who gathered instructor interviews and university adoption requirements",
        ko: "교수자 인터뷰와 대학 도입 요구사항을 수집한 사업개발 공동창업자와 협업",
      },
      {
        en: "Converted live-exam feedback (e.g., 53-student Hanyang midterm) into product improvements within 24 hours",
        ko: "실전 시험 피드백(예: 한양대 53명 중간고사)을 1일 내 제품 개선으로 전환",
      },
    ],
    solution: {
      en: "Built a production assessment SaaS covering exam creation, student sessions, RBAC, AI rubric pre-grading with evidence summaries, and instructor approval—placing AI safely inside real university exam workflows.",
      ko: "시험 생성, 학생 응시, 역할 기반 권한, 근거 요약이 포함된 AI 루브릭 가채점, 교수자 최종 승인까지 통합한 평가 SaaS를 구축해 실제 대학 시험 흐름에 안전하게 통합했습니다.",
    },
    architecture: {
      summary: {
        en: "Next.js and TypeScript application on Vercel with PostgreSQL via Supabase, Clerk RBAC authentication, Prisma data layer, and OpenAI API rubric evaluation workflows.",
        ko: "Vercel의 Next.js·TypeScript 앱, Supabase PostgreSQL, Clerk 역할 기반 인증, Prisma 데이터 계층, OpenAI API 기반 루브릭 평가 워크플로로 구성됩니다.",
      },
      components: [
        {
          en: "Exam authoring and live session management UI",
          ko: "시험 생성·실전 응시 세션 관리 UI",
        },
        {
          en: "Role-aware authentication and access control (Clerk)",
          ko: "역할 인지형 인증·접근 제어 (Clerk)",
        },
        {
          en: "Submission, rubric, and audit data model on PostgreSQL/Supabase",
          ko: "PostgreSQL/Supabase 기반 제출·루브릭·결과 데이터 모델",
        },
        {
          en: "Human-in-the-loop AI rubric pre-grading and evidence summary layer",
          ko: "AI 루브릭 가채점·근거 요약 및 프롬프트 왜곡 방어 계층",
        },
        {
          en: "Instructor review, adjustment, and final approval workspace",
          ko: "교수자 검토·조정·최종 승인 화면",
        },
      ],
    },
    decisions: [
      {
        title: {
          en: "Human-in-the-loop rubric pre-grading over full automation",
          ko: "완전 자동 채점 대신 루브릭 가채점 + 교수자 최종 승인",
        },
        context: {
          en: "High-stakes university exams cannot tolerate opaque LLM misgrading or prompt-injection manipulation.",
          ko: "대학 실전 시험에서는 불투명한 LLM 오채점이나 프롬프트 왜곡을 허용할 수 없습니다.",
        },
        decision: {
          en: "Bind AI pre-grading to instructor-defined rubrics, attach evidence summaries, and require final instructor approval.",
          ko: "AI 가채점을 교수자 루브릭에 정렬하고 근거 요약을 제시한 뒤 교수자가 최종 승인하도록 설계했습니다.",
        },
        tradeoff: {
          en: "Requires instructor review time (~2h instead of 0), but earned 3/3 (100%) instructor reuse and ~80% workload reduction.",
          ko: "교수자 최종 확인 단계(약 2시간)는 남지만, 신뢰를 확보해 재사용률 3/3(100%)과 약 80% 채점 단축을 달성했습니다.",
        },
      },
      {
        title: {
          en: "Productize the full exam workflow",
          ko: "시험 운영 전체 흐름을 제품화",
        },
        context: {
          en: "A standalone grading demo would not survive live university exams.",
          ko: "채점 데모만으로는 실제 대학 시험 운영을 버티기 어려웠습니다.",
        },
        decision: {
          en: "Ship authoring, RBAC, live sessions, evaluation, and approval as one integrated system.",
          ko: "시험 생성·권한·응시·가채점·승인을 하나의 통합 시스템으로 출시했습니다.",
        },
        tradeoff: {
          en: "Broader scope slowed secondary polish, but enabled live operation across 4 universities.",
          ko: "부수 기능 완성도는 늦췄지만 4개 대학 실전 시험 운영이 가능해졌습니다.",
        },
      },
    ],
    deployment: {
      en: "Operated across 4 universities (live exams at Hongik, Dongguk, and Hanyang Universities; coursework at Korea University, including MBA courses), supporting 441 cumulative attempts with 3/3 (100%) instructor reuse.",
      ko: "4개 대학(홍익대·동국대·한양대 실제 시험, 고려대 과제 포함, MBA 수업 포함)에서 누적 441회 응시를 지원하고 교수자 재사용률 3/3(100%)을 기록했습니다.",
    },
    operations: [
      {
        en: "Pre-exam setup for accounts, RBAC roles, rubrics, and session configurations",
        ko: "시험 전 계정·역할 권한·루브릭·세션 설정 준비",
      },
      {
        en: "Live-exam monitoring and same-day incident resolution (e.g., 53-student, 13-question Hanyang midterm)",
        ko: "실전 시험 실시간 모니터링 및 당일 장애 해결(한양대 53명·13문항 중간고사 등)",
      },
      {
        en: "Post-exam instructor feedback folded into production within 24 hours",
        ko: "시험 직후 교수자 피드백을 1일 내 프로덕션에 반영",
      },
    ],
    impact: [
      {
        value: `${METRICS.universitiesCount} univ · ${METRICS.cumulativeAttempts}`,
        label: {
          en: "Universities & cumulative attempts",
          ko: "운영 대학 · 누적 응시 횟수",
        },
        scope: "team",
      },
      {
        value: METRICS.gradingReductionPercent,
        label: {
          en: "Grading workload reduced (~10h → ~2h)",
          ko: "채점 업무 절감 (약 10시간 → 2시간)",
        },
        scope: "product",
      },
      {
        value: METRICS.instructorReuseRate,
        label: {
          en: "Instructor reuse rate",
          ko: "교수자 재사용률",
        },
        scope: "team",
      },
      {
        value: METRICS.coreE2eWindow,
        label: {
          en: "Core E2E shipped (hardened ~3 mo)",
          ko: "초기 핵심 E2E 구현 (약 3개월 고도화)",
        },
        scope: "individual",
      },
    ],
    lessons: [
      {
        en: "Field requirements from BD outreach only become durable product value when translated into permissions, edge-case handling, and reviewable outputs.",
        ko: "사업개발이 가져온 현장 요구는 권한·예외 처리·검토 가능한 결과물로 전환되어야 지속적인 제품 가치가 됩니다.",
      },
      {
        en: "In assessment AI, trust comes from rubric alignment, inspectable evidence, and instructor authority—not fully autonomous scoring.",
        ko: "평가 AI의 신뢰는 완전 자동 채점이 아니라 루브릭 정렬, 검증 가능한 근거, 교수자의 최종 통제권에서 나옵니다.",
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
      "TypeScript",
      "Supabase",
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
    slug: "dashpi-aigo",
    featured: true,
    name: { en: "DashPi / AIGO", ko: "DashPi / AIGO" },
    status: "production",
    category: {
      en: "Applied AI · Edge & Full-stack",
      ko: "Applied AI · 엣지 & 풀스택",
    },
    oneLine: {
      en: "Minister's Award-winning AI dashcam accident-analysis platform (web, mobile & Raspberry Pi 5)",
      ko: "장관상·대상 3관왕 수상 AI 블랙박스 사고분석 플랫폼 (웹·모바일·Raspberry Pi 5)",
    },
    summary: {
      en: "End-to-end AI accident-analysis platform paired with a Raspberry Pi 5 pre/post-incident recording device using YOLO, ByteTrack, and LLM scene re-observation to generate structured incident reports—plus hardware-free video upload via web and mobile (AIGO).",
      ko: "Raspberry Pi 5 사고 전후 영상 보존 단말기와 연계해 YOLO 객체 탐지·ByteTrack 추적·장면 재관찰 기반 AI 사고 리포트(예상 과실 범위, 12대 중과실 근거, 초 단위 타임라인)를 제공하는 풀스택·모바일 플랫폼입니다.",
    },
    timeline: {
      en: "Jun 2026 – Nov 2026",
      ko: "2026.06 – 2026.11",
    },
    resumePeriod: {
      en: "Jun 2026 – Nov 2026",
      ko: "2026.06 – 2026.11",
    },
    resumeRole: {
      en: "Solo Lead for AI, Backend, Web & Mobile (5-person team)",
      ko: "AI 분석·백엔드·웹/앱 1인 개발 리드 (5인 팀)",
    },
    compactRole: {
      en: "Solo Lead (AI, Backend, Web & Mobile · 5-person team)",
      ko: "AI 분석·서버·웹/앱 1인 개발 리드 (5인 팀)",
    },
    resumeSummary: {
      en: "Built an end-to-end AI accident-analysis platform paired with a Raspberry Pi 5 recording device using YOLO, ByteTrack, and LLM re-observation to generate structured incident reports (fault reference range, key violation evidence, second-by-second timeline). Shipped hardware-free video upload via web/mobile (AIGO), passed 207 Python tests, and set up team guardrails (secret scanning, PR templates, 15 ADRs) with automated Railway deploys. (3x 1st-place winner incl. Minister's Award)",
      ko: "Raspberry Pi 5 사고 전후 영상 보존 단말기와 연계해 YOLO 객체 탐지·ByteTrack 추적·장면 재관찰 기반 AI 사고 리포트(예상 과실 범위, 12대 중과실 근거, 초 단위 타임라인)를 제공하는 풀스택·모바일 플랫폼 구축. 단말기 없이 블랙박스 영상 업로드만으로 분석하는 웹·앱(AIGO) 구현, Python 자동화 테스트 207개 통과, 팀 가드레일(비밀값 검사·PR 템플릿·ADR 15건) 및 Railway 자동 배포 구축. (산업통상부 장관상 · 경기도경제과학진흥원장상 · 총장상 3관왕)",
    },
    resumeBullets: [
      {
        en: "Built an AI accident-analysis platform paired with a Raspberry Pi 5 recording device using FastAPI, YOLO, ByteTrack, and LLM scene re-observation to generate structured incident reports (fault reference range, 12 major violations evidence, second-by-second timeline).",
        ko: "Raspberry Pi 5 사고 전후 영상 보존 단말기와 연계해 YOLO 객체 탐지·ByteTrack 추적·장면 재관찰 기반 AI 사고 리포트(예상 과실 범위, 12대 중과실 근거, 초 단위 타임라인) 생성 플랫폼 구축",
      },
      {
        en: "Implemented hardware-free web and mobile (AIGO) apps running the same analysis engine on uploaded dashcam footage.",
        ko: "단말기 없이 기존 블랙박스 영상 업로드만으로 동일 분석 엔진을 실행하는 웹·모바일 앱(AIGO) 아키텍처 구현",
      },
      {
        en: "Passed 207 Python (Pytest) automated tests, established team guardrails (secret scanning, PR templates, 15 ADRs), and automated Railway deployments.",
        ko: "Python 자동화 테스트 207개 통과, 팀 협업 가드레일(비밀값 검사·PR 템플릿·ADR 15건) 및 Railway 자동 배포 체계 구축",
      },
    ],
    compactBullets: [
      {
        en: "Built AI traffic accident analysis platform (Raspberry Pi 5 + YOLO, ByteTrack, LLM) with hardware-free web/mobile video upload.",
        ko: "Raspberry Pi 5 + YOLO·ByteTrack·LLM 기반 교통사고 영상 AI 분석 플랫폼(단말기·웹·앱) 구축",
      },
      {
        en: "Passed 207 Python tests, established 15 ADRs & CI guardrails, and shipped automated Railway deploys (3x 1st-place winner incl. Minister's Award).",
        ko: "Python 자동 테스트 207개 · 팀 가드레일(ADR 15건) · Railway 자동 배포 (장관상 포함 3관왕)",
      },
    ],
    resumeTech: [
      "Python",
      "FastAPI",
      "TypeScript",
      "Next.js",
      "React Native (Expo)",
      "YOLO",
      "ByteTrack",
      "LLM",
      "Raspberry Pi",
      "Railway",
    ],
    compactTech: [
      "Python",
      "FastAPI",
      "TypeScript",
      "Next.js",
      "Expo",
      "YOLO",
      "ByteTrack",
      "Railway",
    ],
    team: {
      en: "5-person team — Justin was solo lead for AI analysis, backend, web, and mobile (AIGO)",
      ko: "5인 팀 — AI 분석·백엔드·웹/앱(AIGO) 1인 개발 리드",
    },
    role: {
      en: "Solo Lead for AI, Backend, Web & Mobile (5-person team)",
      ko: "AI 분석·백엔드·웹/앱 1인 개발 리드 (5인 팀)",
    },
    ownership: [
      {
        en: "Architected and built the AI analysis pipeline combining YOLO detection, ByteTrack tracking, and LLM scene re-observation",
        ko: "YOLO 객체 탐지·ByteTrack 추적·LLM 장면 재관찰을 결합한 AI 사고 분석 파이프라인 설계·구현",
      },
      {
        en: "Built backend APIs, Next.js web app, and React Native (Expo) mobile app (AIGO) enabling hardware-free blackbox video uploads",
        ko: "단말기 없이 블랙박스 영상 업로드만으로 분석하는 백엔드·Next.js 웹·React Native(Expo) 앱(AIGO) 단독 구현",
      },
      {
        en: "Authored 207 passing Python automated tests and established engineering guardrails (secret scanning, PR templates, 15 ADRs, automated Railway deploys)",
        ko: "Python 자동화 테스트 207개 통과, 팀 가드레일(비밀값 검사·PR 템플릿·ADR 15건) 및 Railway 자동 배포 체계 구축",
      },
    ],
    users: [
      {
        en: "Drivers seeking structured post-accident timelines and evidence summaries from dashcam footage",
        ko: "사고 직후 블랙박스 영상에서 구조화된 타임라인과 근거 요약을 확인하려는 운전자",
      },
    ],
    context: {
      en: "Conventional dashcams save raw clips but leave distressed drivers to interpret chaotic footage alone without structured evidence timelines or violation checklists.",
      ko: "기존 블랙박스는 원본 영상만 저장해, 사고 직후 당황한 운전자가 핵심 장면과 중과실 근거를 스스로 해석해야 하는 문제가 있습니다.",
    },
    problem: {
      en: "Post-accident review requires structured, verifiable evidence (second-by-second timelines, violation cues, and fault reference ranges) accessible both from dedicated edge hardware and standard dashcam uploads—without overclaiming legal authority.",
      ko: "사고 대응에는 초 단위 타임라인, 12대 중과실 근거, 예상 과실 범위 등 구조화된 리포트가 필요하며, 전용 단말기뿐 아니라 일반 블랙박스 영상 업로드에서도 접근 가능해야 합니다.",
    },
    constraints: [
      {
        en: "Support both Raspberry Pi 5 edge-captured clips and hardware-free user video uploads",
        ko: "Raspberry Pi 5 단말기 연계 영상과 단말기 없는 일반 블랙박스 업로드를 모두 지원해야 함",
      },
      {
        en: "Output reference ranges and verifiable scene evidence—legal fault determination remains strictly out of scope",
        ko: "예상 과실 범위와 장면 근거를 제시하되, 법적 과실 판정은 명시적 범위 밖으로 유지",
      },
      {
        en: "Maintain code quality and deployment safety across a 5-person team with one software/AI lead",
        ko: "소프트웨어·AI 1인 리드 체제에서 5인 팀이 협업할 수 있는 품질·보안 가드레일 필요",
      },
    ],
    solution: {
      en: "Built DashPi + AIGO: Raspberry Pi 5 captures pre/post-accident clips, while the Python AI pipeline runs YOLO + ByteTrack + LLM scene re-observation to produce structured reports (fault reference range, 12 major violation evidence, second-by-second timeline) delivered via Next.js web and Expo mobile apps on Railway.",
      ko: "Raspberry Pi 5 사고 전후 영상 보존 단말기와 연동되는 AI 분석 백엔드 및 웹·모바일 플랫폼(AIGO)을 구축했습니다. YOLO·ByteTrack·LLM 장면 재관찰로 예상 과실 범위, 12대 중과실 근거, 초 단위 타임라인 리포트를 생성합니다.",
    },
    architecture: {
      summary: {
        en: "Raspberry Pi 5 edge recorder + Python CV/LLM analysis backend (YOLO, ByteTrack, scene re-observation) + Next.js web & React Native (Expo) mobile clients deployed automatically via Railway.",
        ko: "Raspberry Pi 5 사고 전후 보존 단말기 + Python CV/LLM 분석 백엔드(YOLO, ByteTrack, 장면 재관찰) + Next.js 웹 및 React Native(Expo) 모바일 앱으로 구성되며 Railway로 자동 배포됩니다.",
      },
      components: [
        {
          en: "Raspberry Pi 5 pre/post-incident video preservation device (DashPi)",
          ko: "Raspberry Pi 5 사고 전후 영상 보존 단말기 (DashPi)",
        },
        {
          en: "YOLO object detection + ByteTrack multi-object tracking + LLM scene re-observation",
          ko: "YOLO 객체 탐지 + ByteTrack 추적 + LLM 장면 재관찰 파이프라인",
        },
        {
          en: "Structured AI incident report generator (fault reference range, 12 major violations, 1s timeline)",
          ko: "구조화 AI 사고 리포트 생성기(예상 과실 범위, 12대 중과실 근거, 초 단위 타임라인)",
        },
        {
          en: "Hardware-free web (Next.js) & mobile (React Native / Expo) upload platform (AIGO)",
          ko: "단말기 없는 영상 업로드 분석 웹(Next.js)·모바일(React Native / Expo) 플랫폼(AIGO)",
        },
      ],
    },
    decisions: [
      {
        title: {
          en: "Add hardware-free video upload (AIGO) alongside Raspberry Pi 5",
          ko: "전용 단말기 외 일반 영상 업로드 웹·앱(AIGO) 확장",
        },
        context: {
          en: "Requiring dedicated hardware limited user adoption and demo/field accessibility.",
          ko: "전용 단말기 설치가 필수이면 실사용자 접근성과 검증 범위가 크게 제한되었습니다.",
        },
        decision: {
          en: "Decoupled the AI analysis pipeline so drivers can upload standard dashcam footage directly via web or mobile.",
          ko: "AI 분석 파이프라인을 분리해 단말기 없이도 기존 블랙박스 영상 업로드만으로 리포트를 받도록 구현했습니다.",
        },
        tradeoff: {
          en: "Extra media ingestion and cross-platform UI work, dramatically widening real-world usability.",
          ko: "미디어 인제스트와 멀티플랫폼 UI 범위가 늘었지만 실사용성과 검증 폭이 크게 확대되었습니다.",
        },
      },
      {
        title: {
          en: "Reference report with verifiable evidence, not legal verdict",
          ko: "법적 단정이 아닌 근거 중심 참고 리포트",
        },
        context: {
          en: "Overclaiming legal fault judgment would be inaccurate and irresponsible.",
          ko: "AI가 법적 과실을 단정하는 표현은 부정확하고 위험합니다.",
        },
        decision: {
          en: "Present an expected fault reference range backed by second-by-second timeline frames and 12 major violation checks.",
          ko: "초 단위 타임라인과 12대 중과실 근거를 함께 제시하는 예상 과실 범위 리포트로 설계했습니다.",
        },
        tradeoff: {
          en: "Conservative phrasing, significantly stronger trust with judges and users.",
          ko: "과장된 문구 대신 보수적 표현을 택해 심사위원과 사용자의 신뢰를 확보했습니다.",
        },
      },
    ],
    deployment: {
      en: "Automated Railway deployment backed by 207 passing Python automated tests, secret scanning, PR templates, and 15 Architecture Decision Records (ADRs).",
      ko: "Python 자동화 테스트 207개, 비밀값 검사·PR 템플릿·ADR 15건의 팀 가드레일과 함께 Railway 자동 배포로 운영·검증했습니다.",
    },
    impact: [
      {
        value: "3x 1st",
        label: {
          en: "Minister's Award (MOTIR), GBSA Grand Prize & GTEC President's Grand Prize",
          ko: "산업통상부 장관상 · 경기도경제과학진흥원장상 · 총장상 3관왕",
        },
        scope: "team",
      },
      {
        value: String(METRICS.dashpiPythonTests),
        label: {
          en: "Passing Python automated tests & 15 ADRs",
          ko: "Python 자동화 테스트 통과 · ADR 15건",
        },
        scope: "individual",
      },
    ],
    lessons: [
      {
        en: "Combining CV tracking signals (YOLO + ByteTrack) with targeted LLM re-observation produces far more grounded timelines than single-pass prompting.",
        ko: "CV 추적 신호(YOLO + ByteTrack)와 장면 재관찰을 결합하면 단일 프롬프트 대비 훨씬 근거가 분명한 타임라인을 만들 수 있습니다.",
      },
    ],
    technologies: [
      "Python",
      "FastAPI",
      "TypeScript",
      "Next.js",
      "React Native (Expo)",
      "YOLO",
      "ByteTrack",
      "LLM",
      "Raspberry Pi",
      "Railway",
    ],
    cardTechnologies: ["Python", "FastAPI", "Next.js", "React Native", "YOLO"],
    screenshots: [],
    links: {
      github: "https://github.com/jcmaker/aigo",
      githubSecondary: "https://github.com/jcmaker/DashPi",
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
      en: "Campus operations system used by ~400 students/semester across ~2 years of solo maintenance",
      ko: "학기당 약 400명이 사용하며 약 2년간 단독 유지보수·운영한 캠퍼스 운영 시스템",
    },
    summary: {
      en: "Internal operations software for department 3D printers—real-time status, queues, usage records, staff/professor dashboards, and school account integration reducing student input fields from 8 to 1.",
      ko: "학과 3D 프린터의 실시간 상태·대기열·이용 기록·조교/교수 대시보드를 제공하고, 학교 계정 연동으로 학생 입력 항목을 8개에서 1개로 줄인 운영 시스템입니다.",
    },
    timeline: {
      en: "Jul 2023 – Jun 2025",
      ko: "2023.07 – 2025.06",
    },
    resumePeriod: {
      en: "Jul 2023 – Jun 2025",
      ko: "2023.07 – 2025.06",
    },
    resumeRole: {
      en: "Solo Full-stack Developer",
      ko: "풀스택 단독 개발·운영",
    },
    resumeSummary: {
      en: "Solo-built and operated for ~2 years (~400 students/semester); school account integration reduced student input fields from 8 to 1.",
      ko: "학기당 약 400명이 사용하는 학과 3D 프린터 운영 시스템을 약 2년간 단독 유지보수·운영하고, 학교 계정 연동으로 학생 입력 항목을 8개에서 1개로 축소.",
    },
    resumeBullets: [
      {
        en: "Designed, built, and maintained the department 3D printer operations system solo for ~2 years (~400 students/semester).",
        ko: "학기당 약 400명이 사용하는 학과 3D 프린터 운영 시스템을 약 2년간 단독 설계·개발·유지보수",
      },
      {
        en: "Built real-time status monitoring, queues, and instructor dashboards with school account integration, cutting student input fields from 8 to 1.",
        ko: "학교 계정 연동 기반 실시간 장비 모니터링·대기열·교수자 대시보드로 학생 입력 항목을 8개에서 1개로 축소",
      },
    ],
    compactBullets: [
      {
        en: "Operated solo for ~2 years (~400 students/semester); school-account integration cut required student input fields from 8 to 1.",
        ko: "학기당 약 400명 사용 캠퍼스 운영 시스템 2년 단독 유지보수 · 학교 계정 연동으로 입력 항목 8→1개 축소",
      },
    ],
    resumeTech: ["Next.js", "React", "Tailwind CSS"],
    compactTech: ["Next.js", "React", "Tailwind CSS"],
    role: {
      en: "Solo Full-stack Developer",
      ko: "풀스택 단독 개발·운영",
    },
    ownership: [
      {
        en: "Scoped the operational problem with students and staff stakeholders",
        ko: "학생·운영 이해관계자와 함께 운영 문제의 범위를 정의",
      },
      {
        en: "Implemented reservation/status visibility, queue, dashboards, and school account integration (8 → 1 student input fields)",
        ko: "예약·상태 가시성·대기열·대시보드 및 학교 계정 연동(학생 입력 항목 8개 → 1개 축소) 구현",
      },
      {
        en: "Shipped and maintained the system solo for ~2 years across semesters (~400 students/semester)",
        ko: "학기당 약 400명이 사용하는 실제 학과 환경에 배포해 약 2년간 단독 유지보수·운영",
      },
    ],
    users: [
      {
        en: "Students reserving and using printers (~400 per semester)",
        ko: "프린터를 예약·사용하는 학생 (학기당 약 400명)",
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
      en: "Students bypassed cumbersome logging forms, leaving staff without real-time visibility or accurate issue tracking.",
      ko: "학생들이 번거로운 기록 입력을 우회해 로그가 누락되었고, 운영 측은 실시간 현황과 이슈를 파악하기 어려웠습니다.",
    },
    constraints: [
      {
        en: "Had to fit existing department workflows",
        ko: "기존 학과 운영 흐름에 맞아야 함",
      },
      {
        en: "Needed near-zero friction student UX so logging wouldn't be bypassed",
        ko: "기록이 번거로우면 우회되므로 학생 입력 마찰을 최소화해야 함",
      },
    ],
    solution: {
      en: "Built a web operations system with live status, queueing, usage records, staff dashboards, and school account integration that reduced student input fields from 8 to 1.",
      ko: "실시간 상태, 대기열, 이용 기록, 조교·교수 대시보드를 구축하고 학교 계정 연동을 도입해 학생 입력 항목을 8개에서 1개로 줄였습니다.",
    },
    architecture: {
      summary: {
        en: "React/Next.js web app focused on operational visibility and low-friction authentication.",
        ko: "운영 가시성과 낮은 입력 마찰에 초점을 둔 React/Next.js 웹앱입니다.",
      },
      components: [
        {
          en: "School-account integrated student reservation & status views",
          ko: "학교 계정 연동 기반 학생 예약·상태 화면",
        },
        { en: "Queue and availability tracking", ko: "대기열·가용성 추적" },
        { en: "Operator / professor dashboard", ko: "운영자·교수 대시보드" },
      ],
    },
    decisions: [
      {
        title: {
          en: "Eliminate form friction via school account integration (8 → 1 fields)",
          ko: "학교 계정 연동으로 학생 입력 항목 8개 → 1개 축소",
        },
        context: {
          en: "Students skipped logging whenever manual entry felt slow.",
          ko: "수동 입력 항목이 많으면 학생들이 기록을 건너뛰는 문제가 반복되었습니다.",
        },
        decision: {
          en: "Auto-populate student metadata via school account integration so only 1 input field remains.",
          ko: "학교 계정 연동으로 기본 정보를 자동 채우고 학생이 입력할 항목을 1개만 남겼습니다.",
        },
        tradeoff: {
          en: "Added auth integration complexity, while making semester-wide logging effortless.",
          ko: "인증 연동 복잡도는 늘었지만 학기 단위 운영 기록의 채택률을 크게 높였습니다.",
        },
      },
    ],
    deployment: {
      en: "Maintained and operated solo for ~2 years (Jul 2023 – Jun 2025) with ~400 students using the system each semester.",
      ko: "2023.07 – 2025.06 약 2년간 단독 유지보수·운영하며 학기당 약 400명이 사용했습니다.",
    },
    impact: [
      {
        value: METRICS.printerStudentsPerSemester,
        label: {
          en: "Students/semester (~2 yrs solo ops)",
          ko: "학기당 이용 학생 (약 2년 단독 운영)",
        },
        scope: "product",
      },
      {
        value: "8 → 1",
        label: {
          en: "Student input fields via school account integration",
          ko: "학교 계정 연동으로 학생 입력 항목 축소",
        },
        scope: "individual",
      },
    ],
    lessons: [
      {
        en: "Internal tools win when they reduce input friction for end users and operational ambiguity for staff at the same time.",
        ko: "내부 툴은 사용자의 입력 마찰과 운영자의 정보 모호함을 동시에 줄일 때 오래 살아남습니다.",
      },
    ],
    technologies: ["Next.js", "React", "Tailwind CSS"],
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
    slug: "prd-maker",
    featured: true,
    name: { en: "PRD Maker", ko: "PRD Maker" },
    status: "open-source",
    category: {
      en: "Open-source AI workflow tool",
      ko: "오픈소스 AI 워크플로 도구",
    },
    oneLine: {
      en: "Open-source PRD generation workflow tool for AI coding agents (Claude Code & Codex)",
      ko: "AI 코딩 에이전트(Claude Code·Codex)용 오픈소스 PRD 생성 워크플로우 도구",
    },
    summary: {
      en: "Interview-driven PRD generator that produces an executable PRD.md for Claude Code, Codex, and agent skills—plus a structure linter (17 GitHub stars, 8 forks as of 2026-12).",
      ko: "짧은 인터뷰로 실행 가능한 PRD.md를 만들고 Claude Code·Codex에서 활용하며 구조 린터로 검증하는 오픈소스 도구입니다(2026-12 기준 GitHub 17 Stars · 8 Forks).",
    },
    timeline: {
      en: "Jul 2026 – Present",
      ko: "2026.07 – 현재",
    },
    resumePeriod: {
      en: "Jul 2026 – Present",
      ko: "2026.07 – 현재",
    },
    resumeRole: {
      en: "Open-source Creator & Maintainer",
      ko: "오픈소스 제작·메인테이너",
    },
    resumeSummary: {
      en: "Open-source PRD generation workflow tool for AI coding agents (Claude Code & Codex) — GitHub 17 Stars · 8 Forks (2026-12 snapshot).",
      ko: "AI 코딩 에이전트(Claude Code·Codex)용 오픈소스 PRD 생성 워크플로우 도구 · GitHub 17 Stars · 8 Forks (2026-12 기준).",
    },
    resumeBullets: [
      {
        en: "Built an interview-driven PRD.md generator plugin for Claude Code and Codex to prevent scope drift and enforce verifiable acceptance criteria.",
        ko: "Claude Code·Codex 등 AI 코딩 에이전트의 과설계·범위 이탈을 방지하는 인터뷰 기반 PRD.md 생성 오픈소스 플러그인 개발",
      },
      {
        en: "Shipped adaptive interview depth and a markdown structure linter — GitHub 17 Stars · 8 Forks (2026-12 snapshot).",
        ko: "적응형 인터뷰·구조 린터 구현 및 오픈소스 운영 — GitHub 17 Stars · 8 Forks (2026-12 기준)",
      },
    ],
    compactBullets: [
      {
        en: "Interview-driven PRD generator plugin for Claude Code & Codex to prevent agent scope drift (17 GitHub Stars · 8 Forks).",
        ko: "Claude Code·Codex용 인터뷰 기반 PRD 생성 플러그인 오픈소스 운영 (GitHub 17 Stars · 8 Forks)",
      },
    ],
    resumeTech: ["Python", "Markdown", "Claude Code", "Codex"],
    compactTech: ["Python", "Markdown"],
    role: {
      en: "Creator & Maintainer",
      ko: "제작·메인테이너",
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
      en: `Open source on GitHub (${METRICS.prdMakerStars} stars, ${METRICS.prdMakerForks} forks as of 2026-12).`,
      ko: `GitHub 오픈소스 (2026-12 기준 ${METRICS.prdMakerStars} Stars · ${METRICS.prdMakerForks} Forks).`,
    },
    impact: [
      {
        value: `${METRICS.prdMakerStars}★ / ${METRICS.prdMakerForks} forks`,
        label: {
          en: "GitHub stars & forks (2026-12 snapshot)",
          ko: "GitHub 스타 · 포크 (2026-12 기준)",
        },
        scope: "product",
      },
    ],
    technologies: [
      "Python",
      "Markdown",
      "Claude Code",
      "Codex",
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
    slug: "gtec-board",
    featured: false,
    additional: true,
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
    timeline: {
      en: "May 2026 – Present",
      ko: "2026.05 – 현재",
    },
    resumePeriod: {
      en: "May 2026 – Present",
      ko: "2026.05 – 현재",
    },
    resumeRole: {
      en: "Solo Full-stack & AI Builder",
      ko: "풀스택·AI 통합 단독 구축",
    },
    resumeSummary: {
      en: "Real-time multi-tenant issue tracker with keyboard-first workflows and an org-scoped AI agent for task creation, search, and summarization.",
      ko: "키보드 중심 실시간 멀티테넌트 이슈 트래커 및 조직 범위 AI 에이전트 단독 구축.",
    },
    resumeBullets: [
      {
        en: "Built and operated a keyboard-first real-time multi-tenant issue tracker with an org-scoped AI agent for campus and product teams.",
        ko: "캠퍼스·제품 팀을 위한 키보드 중심 실시간 멀티테넌트 이슈 트래커 및 조직 범위 AI 에이전트 단독 구축·Live 베타 운영",
      },
    ],
    resumeTech: ["Next.js", "TypeScript", "Clerk"],
    role: {
      en: "Solo Full-stack & AI Builder",
      ko: "풀스택·AI 통합 단독 구축",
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
