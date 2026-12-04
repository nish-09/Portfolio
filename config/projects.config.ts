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
  liveUrl?: string;
  isResearch?: boolean;
}

/** Exact display order for the featured proof-of-work section. */
export const FEATURED_REPO_ORDER = [
  'ARGMT',
  'DentxAi',
  'Customer360',
  'ProxyBuster',
  'MarksWala',
  'Hemratan-Apartment-Manager',
  'Six-Fingers',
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
  ARGMT: {
    repoName: 'ARGMT',
    name: 'ARGMT',
    status: 'Research',
    date: '2026',
    category: 'Research · Long-Context & Memory',
    domainTags: ['AI/ML'],
    problemStatement:
      'Fixed top-k RAG retrieves redundant chunks and misses multi-turn context across long conversations.',
    description:
      'Adaptive Relevance-Guided Memory Transformer (LocalMemoryAI): a local-first, LangGraph-orchestrated memory router combining STM/LTM routing, hybrid vector + BM25 retrieval, adaptive relevance scoring, and MMR re-ranking.',
    solution:
      'Built a 9-stage memory pipeline with learned/rule-based routing, dynamic depth control, multi-factor relevance scoring (semantic, recency, importance, frequency), and periodic STM-to-LTM consolidation.',
    highlights: [
      'Intent & coreference-aware memory routing (STM, LTM, or skip retrieval)',
      'Hybrid ChromaDB semantic + BM25 retrieval with MMR diversity re-ranking',
      'Feedback analyzer and periodic consolidation engine for memory decay/promotion',
    ],
    tech: ['Python', 'FastAPI', 'LangGraph', 'ChromaDB', 'PyTorch', 'React'],
    image: '/projects/argmt.svg',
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
      'Confidence scores, Low/Medium/High severity estimation, and oral care guidance',
      'Side-by-side comparison between healthy tooth references and uploaded scans',
    ],
    tech: ['Python', 'YOLOv8', 'Ultralytics', 'FastAPI', 'React'],
    image: '/projects/dentxai.svg',
  },
  Customer360: {
    repoName: 'Customer360',
    name: 'Customer360',
    status: 'Completed',
    date: '2026',
    category: 'FinTech · Full-Stack',
    domainTags: ['Full-stack'],
    problemStatement:
      'Wealth-management client data is fragmented across equity, mutual fund, insurance, and loan systems.',
    description:
      'Wealth-management Customer 360 and Opportunity Engine (Codeissance PS-04) that reconciles siloed holdings into a single golden customer identity and surfaces ranked product opportunities.',
    solution:
      'Built with Next.js 16, Prisma 7, PostgreSQL, and HS256 JWT RBAC for RMs, Managers, and Admins with PAN-based identity resolution and an auditable rule engine.',
    highlights: [
      'Unified 360° profile merging equity, MF, insurance, and loan records',
      'Configurable, auditable opportunity rules (e.g., SIP and Term Insurance triggers)',
      'Role-scoped views for Relationship Managers, Managers, and Data Stewards',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    image: '/projects/customer360.svg',
  },
  ProxyBuster: {
    repoName: 'ProxyBuster',
    name: 'Proxy Busters',
    status: 'Completed',
    date: '2026',
    category: 'Security · Full-Stack',
    domainTags: ['Full-stack'],
    problemStatement:
      'Static classroom attendance QR codes are trivially bypassed with forwarded screenshots and shared logins.',
    description:
      'Anti-proxy college attendance platform enforcing 5-second HMAC-signed rotating QR tokens over WebSockets, single active sessions, and server-side anomaly flagging without GPS or facial recognition.',
    solution:
      'Paired a Next.js App Router frontend (in-browser QR scan/render) with FastAPI, PostgreSQL, WebSocket session rooms, a 60-minute logout cooldown, and optional Isolation Forest anomaly scoring.',
    highlights: [
      '5s HMAC-signed rotating QR tokens (default in backend config) broadcast via WebSockets',
      'Single-session enforcement + 60-minute voluntary logout cooldown',
      'Audited manual-override flow for professors and ML anomaly flags',
    ],
    tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'WebSockets', 'scikit-learn'],
    image: '/projects/proxy-busters.svg',
    liveUrl: 'https://proxy-buster.vercel.app',
  },
  MarksWala: {
    repoName: 'MarksWala',
    name: 'MarksWala',
    status: 'Completed',
    date: '2026',
    category: 'EdTech · AI Evaluation',
    domainTags: ['AI/ML', 'Full-stack'],
    problemStatement:
      'Evaluating handwritten university answer sheets by hand is slow, while naive LLM graders risk silent score tampering.',
    description:
      'AI-assisted handwritten answer-sheet evaluation platform where Gemini drafts criterion judgments against frozen rubrics while PostgreSQL triggers and teacher reviews guarantee the teacher always has the final say.',
    solution:
      'Architected Next.js + FastAPI + PostgreSQL (immutability triggers) + Dramatiq/Redis + Qdrant (course-scoped RAG) so every mark traces cleanly back to the scanned page and rubric.',
    highlights: [
      'AI never sets final marks; backend enforces rubric bounds and computes totals',
      'PostgreSQL triggers protect original OCR, AI evaluations, and teacher overrides',
      'Separate OCR, mapping, retrieval, and evaluation confidence signals',
    ],
    tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'Qdrant', 'Redis', 'Gemini'],
    image: '/projects/markswala.svg',
  },
  'Hemratan-Apartment-Manager': {
    repoName: 'Hemratan-Apartment-Manager',
    name: 'Hemratan-Apartment-Manager',
    status: 'Completed',
    date: '2026',
    category: 'SaaS · Full-Stack',
    domainTags: ['Full-stack'],
    problemStatement:
      'Housing societies still juggle paper visitor registers, WhatsApp complaint threads, and manual billing spreadsheets.',
    description:
      'Multi-role residential society management SaaS (~100 flats, 4 dedicated portals) replacing manual visitor logs, complaint tracking, parking slots, and maintenance billing.',
    solution:
      'Built on Next.js App Router, React 19, strict TypeScript, and Supabase PostgreSQL with Row-Level Security, 6-digit OTP visitor verification, and integer-paise billing snapshots.',
    highlights: [
      'Four role portals: Resident, Security Guard, Managing Committee, and Super Admin',
      'OTP + intercom visitor onboarding, parking slots, and staff attendance',
      'Hybrid maintenance billing in integer paise with immutable snapshots and RLS',
    ],
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    image: '/projects/hemratan.svg',
  },
  'Six-Fingers': {
    repoName: 'Six-Fingers',
    name: 'Six-Fingers',
    status: 'Completed',
    date: '2026',
    category: 'Computer Vision · Realtime',
    domainTags: ['AI/ML', 'Full-stack'],
    problemStatement:
      'Online hand-cricket loses face-to-face spontaneity when players cannot verify live hand gestures fairly before reveal.',
    description:
      'Real-time multiplayer Hand Cricket over WebRTC video using MediaPipe 21-landmark hand tracking, a server-authoritative FastAPI WebSocket engine, and fair-play privacy shields during turn selection.',
    solution:
      'Combined client-side MediaPipe finger-counting (1–6) and WebRTC peer video with server-locked turns, procedural Web Audio SFX, and 4-language commentary (EN, HI, MR, GU).',
    highlights: [
      'In-browser MediaPipe 21-landmark gesture recognition (1–6) + keypad fallback',
      'Server-locked secret moves with fair-play privacy shield over WebRTC video',
      'Synthesized Web Audio SFX + spoken multilingual commentary',
    ],
    tech: ['Next.js', 'FastAPI', 'WebRTC', 'MediaPipe', 'WebSockets'],
    image: '/projects/six-fingers.svg',
    liveUrl: 'https://six-fingers.vercel.app',
  },
};

export interface NonFeaturedOverride {
  name?: string;
  description: string;
  domainTags: ProjectDomainTag[];
  liveUrl?: string;
}

export const NON_FEATURED_OVERRIDES: Record<string, NonFeaturedOverride> = {
  Liftr: {
    name: 'Liftr',
    description:
      'Progressive-overload fitness tracking web app built with Next.js, TypeScript, Drizzle, and Supabase.',
    domainTags: ['Full-stack'],
    liveUrl: 'https://liftr-pi.vercel.app',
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
