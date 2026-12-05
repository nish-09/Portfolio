export type ProjectDomainTag = 'AI/ML' | 'Full-stack' | 'Mobile';
export type ProjectStatus = 'Completed' | 'In Progress' | 'Experimental' | 'Research';

export interface CuratedProjectOverride {
  repoName: string;
  name?: string;
  status?: ProjectStatus;
  date?: string;
  category?: string;
  domainTags: ProjectDomainTag[];
  problemStatement: string;
  description: string;
  solution: string;
  highlights: string[];
  tech: string[];
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  privateRepo?: boolean;
  isResearch?: boolean;
  /** Factual, plain usage note with explicit date when available. */
  userMetric?: string;
}

/** Exact display order for the featured proof-of-work section. */
export const FEATURED_REPO_ORDER = [
  'Customer360',
  'MarksWala',
  'Liftr',
  'rctsec',
  'ARGMT',
  'DentxAi',
] as const;

/** Repos excluded from the "More projects" grid (empty, profile, self, or superseded stubs). */
export const EXCLUDED_REPOS = new Set<string>([
  'ASDND',
  'nish-09',
  'Password-Generator',
  'Proxy-Buster',
  'Portfolio',
]);

export const FEATURED_PROJECTS_CONFIG: Record<string, CuratedProjectOverride> = {
  Customer360: {
    repoName: 'Customer360',
    name: 'Customer360',
    status: 'Completed',
    date: '2026',
    category: 'FinTech · Full-Stack',
    domainTags: ['Full-stack'],
    problemStatement:
      'Financial customer records are fragmented across equity, mutual fund, insurance, and loan systems without unified lineage or cross-sell visibility.',
    description:
      'Financial Customer 360 platform using probabilistic entity and conflict resolution to reconcile siloed customer records into a unified profile and generate explainable cross-sell recommendations.',
    solution:
      'Built with Next.js, TypeScript, Prisma, PostgreSQL, and HS256 JWT role-based access control to match records across product systems, resolve attribute conflicts, and surface traceable cross-sell recommendations.',
    highlights: [
      'Probabilistic entity resolution and attribute conflict handling across siloed product datasets',
      'Explainable cross-sell recommendation rules with transparent trigger reasoning',
      'Role-scoped dashboards for Relationship Managers, Managers, and Data Stewards',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    image: '/projects/customer360.webp',
    imageAlt:
      'Architecture diagram of Customer360 showing siloed equity, mutual fund, insurance, and loan CSV ingestion flowing into probabilistic entity resolution, PostgreSQL golden profiles, and role-scoped portals',
  },
  MarksWala: {
    repoName: 'MarksWala',
    name: 'MarksWala',
    status: 'Completed',
    date: '2026',
    category: 'EdTech · AI Evaluation',
    domainTags: ['AI/ML', 'Full-stack'],
    problemStatement:
      'Evaluating handwritten answer sheets by hand is slow, while naive LLM graders risk silent score tampering.',
    description:
      'AI-assisted evaluation pipeline for handwritten answer sheets with a human-in-the-loop workflow for teachers to review and finalise marks, reducing per-sheet grading time from approx. 3 minutes to 1 minute.',
    solution:
      'Architected Next.js, FastAPI, PostgreSQL immutability triggers, Redis/Dramatiq workers, Qdrant vector search, and Gemini evaluation drafts so every rubric adjustment remains auditable by the teacher.',
    highlights: [
      'Reduces per-sheet grading time from approx. 3 minutes to 1 minute with human-in-the-loop sign-off',
      'PostgreSQL triggers enforce immutable OCR records, frozen approved rubrics, and append-only teacher overrides',
      'Course-scoped Qdrant retrieval and rubric-bounded scoring signals for every criterion',
    ],
    tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'Qdrant', 'Redis', 'Gemini'],
    image: '/projects/markswala.webp',
    imageAlt:
      'Pipeline diagram of MarksWala showing scanned OCR extraction, Qdrant course RAG, Gemini draft scoring, teacher override review (~3 min to ~1 min per sheet), and PostgreSQL immutability triggers',
  },
  Liftr: {
    repoName: 'Liftr',
    name: 'Liftr',
    status: 'Completed',
    date: '2026',
    category: 'Fitness · Full-Stack',
    domainTags: ['Full-stack'],
    problemStatement:
      'Strength tracking apps rarely unify live progressive-overload guidance, anatomical muscle-volume coverage, and offline gym resilience.',
    description:
      'Multi-user fitness tracking platform combining live workout logging, a rule-based double progression engine, dynamic body metrics, 15-muscle SVG heatmaps, and offline IndexedDB workout recovery.',
    solution:
      'Engineered with Next.js App Router, React, TypeScript, Drizzle ORM, Supabase PostgreSQL with Row-Level Security, Zustand state stores, Recharts analytics, and IndexedDB offline sync plus JSON/CSV import-export.',
    highlights: [
      'Rule-based double progression engine (+1 rep increments, +2.5 kg step-ups, and Epley 1RM calculations)',
      '15-muscle anterior/posterior SVG heatmap tracking hypertrophic working-set coverage',
      'Offline IndexedDB active-workout persistence paired with multi-day split plan building and background rest timers',
    ],
    tech: [
      'Next.js',
      'TypeScript',
      'Drizzle ORM',
      'Supabase',
      'PostgreSQL',
      'Zustand',
      'Recharts',
    ],
    image: '/projects/liftr.webp',
    imageAlt:
      'Live sign-in screen capture of the Liftr progressive-overload fitness web app',
    liveUrl: 'https://liftr-workout.vercel.app',
    userMetric: '5 users as of Dec 2026',
  },
  rctsec: {
    repoName: 'rctsec',
    name: 'Rotaract Club of TSEC Website',
    status: 'Completed',
    date: '2026',
    category: 'Community · Next.js',
    domainTags: ['Full-stack'],
    privateRepo: true,
    problemStatement:
      'Club events, flagship initiatives, leadership teams, and galleries needed one accessible digital hub for students and sponsors.',
    description:
      'Official website for the Rotaract Club of Thadomal Shahani Engineering College (RCTSEC) with events, team, projects, gallery, and contact pages.',
    solution:
      'Built and maintained in Next.js with dedicated routes for club initiatives, event details, team structure, gallery, and contact.',
    highlights: [
      'Official Next.js website covering events, team, projects, gallery, and contact pages',
      'Dedicated event pages showcasing flagship initiatives and community service drives',
      'Built and actively maintained in production for the Rotaract Club of TSEC',
    ],
    tech: ['Next.js'],
    image: '/projects/rctsec.webp',
    imageAlt:
      'Live homepage hero capture of the Rotaract Club of TSEC official Next.js website',
    liveUrl: 'https://www.rctsec.website/',
  },
  ARGMT: {
    repoName: 'ARGMT',
    name: 'ARGMT',
    status: 'Research',
    date: '2026',
    category: 'Research · Long-Context & Memory',
    domainTags: ['AI/ML'],
    problemStatement:
      'Fixed top-k RAG retrieves noisy chunks on simple queries and misses multi-turn dependencies across long conversations.',
    description:
      'Adaptive Relevance-Guided Memory Transformer (LocalMemoryAI): a local-first, LangGraph-orchestrated memory router combining STM/LTM routing, hybrid semantic + BM25 retrieval, relevance scoring, and MMR re-ranking.',
    solution:
      'Built a multi-stage adaptive memory pipeline with intent-conditioned routing, dynamic retrieval depth control, multi-factor relevance scoring (semantic, recency, importance, frequency), and periodic STM-to-LTM consolidation.',
    highlights: [
      'Intent & coreference-aware memory routing across STM, LTM, external stores, or zero-retrieval skip',
      'Hybrid ChromaDB semantic + BM25 retrieval with MMR diversity re-ranking',
      'Feedback analyzer and periodic consolidation engine for memory decay and promotion',
    ],
    tech: ['Python', 'FastAPI', 'LangGraph', 'ChromaDB', 'PyTorch', 'React'],
    image: '/projects/argmt.webp',
    imageAlt:
      'Architecture diagram of ARGMT detailing query understanding, intent-conditioned STM/LTM memory routing, hybrid BM25 and ChromaDB MMR scoring, token-budget context building, and background consolidation',
    isResearch: true,
  },
  DentxAi: {
    repoName: 'DentxAi',
    name: 'DentXAI',
    status: 'Completed',
    date: '2026',
    category: 'Computer Vision · Healthcare',
    domainTags: ['AI/ML'],
    problemStatement:
      'Patients rarely get fast, understandable screening feedback on dental X-rays or tooth photos before visiting a clinic.',
    description:
      'AI-powered dental diagnostic assistant using a custom-trained YOLOv8 object detector to flag Tooth, Caries, Cavity, and Crack regions with severity estimates and side-by-side healthy reference views.',
    solution:
      'Trained YOLOv8 on dental X-ray imagery and exposed a FastAPI /predict inference backend paired with a drag-and-drop React diagnostic dashboard.',
    highlights: [
      'YOLOv8 detection across 4 classes (Tooth, Caries, Cavity, Crack)',
      'Low/Medium/High severity estimation and plain-language oral care guidance',
      'Side-by-side comparison between healthy tooth reference imagery and uploaded scans',
    ],
    tech: ['Python', 'YOLOv8', 'Ultralytics', 'FastAPI', 'React'],
    image: '/projects/dentxai.webp',
    imageAlt:
      'Inference flow diagram of DentXAI mapping React upload scans through FastAPI POST /predict and YOLOv8 detection (Tooth, Caries, Cavity, Crack) to severity assessment and healthy reference pairing',
  },
};

export interface NonFeaturedOverride {
  name?: string;
  description: string;
  domainTags: ProjectDomainTag[];
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
}

export const NON_FEATURED_OVERRIDES: Record<string, NonFeaturedOverride> = {
  'Hemratan-Apartment-Manager': {
    name: 'Hemratan Apartment Manager',
    description:
      'Multi-role residential society management SaaS (Resident, Security Guard, Committee, Super Admin) with OTP visitor verification, complaints, and maintenance billing.',
    domainTags: ['Full-stack'],
    image: '/projects/hemratan.webp',
    imageAlt:
      'Architecture diagram of Hemratan Apartment Manager connecting four role portals through Next.js App Router API guards to OTP visitor workflows, complaints, billing, and Supabase PostgreSQL RLS',
  },
  ProxyBuster: {
    name: 'Proxy Busters',
    description:
      'Anti-proxy college attendance platform using 5-second HMAC-signed rotating QR tokens over WebSockets, single-session locks, and 60-minute cooldowns.',
    domainTags: ['Full-stack'],
    liveUrl: 'https://proxy-buster.vercel.app',
    image: '/projects/proxy-busters.webp',
    imageAlt:
      'Live screenshot of the Proxy Busters sign-in page showing the college email authentication card and branding',
  },
  'Six-Fingers': {
    name: 'Six-Fingers',
    description:
      'Real-time multiplayer Hand Cricket over WebRTC video using MediaPipe 21-landmark hand tracking and server-authoritative FastAPI WebSockets.',
    domainTags: ['AI/ML', 'Full-stack'],
    liveUrl: 'https://six-fingers.vercel.app',
    image: '/projects/six-fingers.webp',
    imageAlt:
      'Live screenshot of the Six Fingers multiplayer hand cricket arena featuring matchmaking and match room controls',
  },
  'Minithon-2026': {
    name: 'NEXA (Minithon 2026)',
    description:
      'AI-assisted neighborhood assistance orchestration platform matching help requests with local responders.',
    domainTags: ['AI/ML', 'Full-stack'],
  },
  July: {
    name: 'July',
    description:
      'Local-first AI desktop voice & command assistant for Windows built in Python.',
    domainTags: ['AI/ML'],
  },
  CoverMe: {
    name: 'CoverMe',
    description: 'Lightweight excuse & cover-story generator web app.',
    domainTags: ['Full-stack'],
    liveUrl: 'https://coverme-excuse-generator.vercel.app',
  },
  DhobiDash: {
    name: 'DhobiDash',
    description:
      'Laundry pickup, scheduling, and order-tracking web app built with React, Vite, and Supabase.',
    domainTags: ['Full-stack'],
    liveUrl: 'https://dhobi-dash.vercel.app',
  },
  Rangmandir: {
    name: 'RangMandir',
    description:
      'Cultural showcase and event web platform built with TypeScript, Vite, and Tailwind CSS.',
    domainTags: ['Full-stack'],
  },
  Biodiversity: {
    name: 'Biodiversity',
    description:
      'Interactive conservation awareness web app built with TypeScript and Tailwind CSS.',
    domainTags: ['Full-stack'],
    liveUrl: 'https://biodiversity-eta.vercel.app',
  },
  GlowGenie: {
    name: 'GlowGenie',
    description: 'Skincare & beauty web prototype built with React and Vite.',
    domainTags: ['Full-stack'],
  },
  Cinehunt: {
    name: 'CineHunt',
    description: 'Movie discovery web app built with TypeScript.',
    domainTags: ['Full-stack'],
  },
  'Marvel-Redesign': {
    name: 'Marvel Redesign',
    description: 'Interactive Marvel concept redesign built with TypeScript.',
    domainTags: ['Full-stack'],
  },
  'Tap-n-Total': {
    name: "Tap n' Total",
    description: 'Quick bill-splitting and tip calculator web utility.',
    domainTags: ['Full-stack'],
    liveUrl: 'https://tap-n-total.vercel.app',
  },
  PassCraft: {
    name: 'PassCraft',
    description: 'Client-side password generator and strength utility.',
    domainTags: ['Full-stack'],
    liveUrl: 'https://pass-craft-sandy.vercel.app',
  },
  'Rock-Paper-Scissors': {
    name: 'Rock Paper Scissors',
    description: 'Browser mini-game with animated throws and score tracking.',
    domainTags: ['Full-stack'],
    liveUrl: 'https://rock-paper-scissors-eta-six.vercel.app',
  },
  'Happy-Diwali': {
    name: 'Happy Diwali',
    description: 'Interactive festive greeting experience in TypeScript.',
    domainTags: ['Full-stack'],
    liveUrl: 'https://happy-diwali-brown.vercel.app',
  },
  Minithon: {
    name: 'Minithon',
    description: 'Hackathon event web platform built with TypeScript.',
    domainTags: ['Full-stack'],
  },
  Pomodoro: {
    name: 'Pomodoro',
    description: 'Minimal dark-mode focus interval timer.',
    domainTags: ['Full-stack'],
  },
  'Netflix-Clone': {
    name: 'Netflix Clone',
    description: 'Streaming UI recreation built with HTML and CSS.',
    domainTags: ['Full-stack'],
  },
  'my-memory-scrapbook': {
    name: 'Memory Scrapbook',
    description:
      'Mood-tagged local photo and memory scrapbook web app with offline storage.',
    domainTags: ['Full-stack'],
  },
  'MPR-SEM4-2026': {
    name: 'MPR Sem 4 (2026)',
    description: 'Semester 4 mini-project repository in Python.',
    domainTags: ['AI/ML'],
  },
};
