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
  location: 'Mumbai, Maharashtra, India',
  resumeHref: '/resume.pdf?v=2026-12-04',
  resumeFilename: 'Nishit_Parikh_Resume.pdf',
  education: {
    degree: 'B.E. in Artificial Intelligence & Data Science',
    institution: 'Thadomal Shahani Engineering College, University of Mumbai',
    period: '2024 – 2028',
    cgpa: '8.65',
  },
  hero: {
    tagline: 'AI & Data Science · Full-Stack Systems',
    roleLines: [
      'Building RAG systems, LLM applications, and full-stack platforms.',
      'B.E. AI & Data Science at TSEC, Mumbai (CGPA 8.65).',
    ],
    statusLine: 'Now: President @ Rotaract TSEC · Building ARGMT',
  },
  about: {
    // DRAFT FOR REVIEW — edit these paragraphs directly before removing this comment.
    // TODO (conflict with previous resume): Suvidha Foundation (Jul–Aug 2025) and DentXAI
    // wording are omitted here until you confirm which version (new resume vs code) to display.
    paragraphs: [
      "I'm a B.E. Artificial Intelligence & Data Science student at Thadomal Shahani Engineering College (TSEC), University of Mumbai (2024–2028, CGPA 8.65), building retrieval-augmented generation (RAG) systems, LLM applications, and full-stack platforms.",
      'I work primarily with Python, TypeScript, FastAPI, Next.js, PostgreSQL, and vector stores like ChromaDB and Qdrant — across builds including Customer360, MarksWala, Hemratan Apartment Manager, and ARGMT.',
      'I lead a 100+ member team as President of the Rotaract Club of TSEC (previously Joint Secretary and General Body Member) and completed a Research Internship at TSEC (Jun–Jul 2026) co-building ARGMT.',
    ],
    tags: [
      'RAG & LLM Systems',
      'Full-Stack Engineering',
      'Python · FastAPI · Next.js',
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
