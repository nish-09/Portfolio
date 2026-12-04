export const FEATURE_FLAGS = {
  showResearch: false,
  showLeetCode: false,
} as const;

export const SITE_CONFIG = {
  name: 'Nishit Parikh',
  shortName: 'Nishit',
  firstName: 'Nishit',
  lastName: 'Parikh',
  siteUrl: 'https://nishit-parikh-portfolio.vercel.app',
  githubUsername: 'nish-09',
  leetcodeUsername: 'Nish_Parikh',
  email: 'nishit.parikh9@gmail.com',
  location: 'Mumbai, India',
  resumeHref: '/resume.pdf?v=2026-12-04',
  resumeFilename: 'Nishit_Parikh_Resume.pdf',
  hero: {
    tagline: 'AI & Data Science · Full-Stack Systems',
    roleLines: [
      'Building memory-routed AI systems and production web apps.',
      'B.E. AI & Data Science at TSEC, Mumbai.',
    ],
    statusLine: 'Now: President @ Rotaract TSEC · Building ARGMT',
  },
  about: {
    // DRAFT FOR REVIEW — edit these paragraphs directly before removing this comment.
    paragraphs: [
      "I'm a B.E. AI & Data Science undergraduate at Thadomal Shahani Engineering College (TSEC), Mumbai, building end-to-end systems where applied ML meets production web software.",
      'Recent builds span Next.js, TypeScript, FastAPI, PostgreSQL, and PyTorch/LangGraph — from anti-proxy rotating-QR attendance and dental X-ray screening to rubric-locked answer evaluation and adaptive LLM memory routing.',
      'Previously a Frontend Development Intern at Suvidha Foundation (NGO) and Joint Secretary at Rotaract Club of TSEC; currently serving as President of Rotaract Club of TSEC while expanding ARGMT.',
    ],
    tags: [
      'Applied AI & ML',
      'Full-Stack Engineering',
      'Computer Vision & RAG',
    ],
  },
  contact: {
    eyebrow: '05 · Contact',
    heading: 'Get in Touch',
    subtitle:
      'Open to internships, research collaborations, and full-stack engineering roles. Reach me directly or send a note below.',
    enquiryEyebrow: 'Direct message',
    enquiryHeading: 'Start a conversation',
    enquirySubtitle:
      'Send an enquiry for collaborations, freelance builds, or hiring — no account required.',
  },
} as const;
