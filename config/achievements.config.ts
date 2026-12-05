export interface AchievementItem {
  index: string;
  label: string;
  title: string;
  organization: string;
  date: string;
  context: string;
  href?: string;
  hrefLabel?: string;
}

export interface CompactAchievementItem {
  category: string;
  title: string;
  issuer: string;
  date?: string;
  href?: string;
}

/**
 * Achievements & Milestones sourced from `public/resume.pdf` and confirmed choices.
 * Ordered by recruiter impact: hackathons & research first, leadership & internships,
 * then additional hackathon recognitions and prior internships.
 */
export const ACHIEVEMENTS_CONFIG: AchievementItem[] = [
  {
    index: '01',
    label: 'Hackathon',
    title: '4th of 40 Teams — Industry Domain',
    organization: 'CODEISSANCE 2026',
    date: '2026',
    context:
      'Engineered Customer360 using probabilistic entity matching and explainable cross-sell recommendations; sole team from TSEC in the Industry domain.',
    href: 'https://github.com/nish-09/Customer360',
    hrefLabel: 'Customer360 repo',
  },
  {
    index: '02',
    label: 'Research',
    title: 'ARGMT: Adaptive Relevance-Guided Memory Transformer',
    organization: 'Technical Report · Preprint / under revision',
    date: 'Jun 2026',
    context:
      'ARGMT: adaptive memory-routing architecture for RAG, technical report, preprint / under revision.',
    href: 'https://github.com/nish-09/ARGMT',
    hrefLabel: 'ARGMT repo',
  },
  {
    index: '03',
    label: 'Leadership',
    title: 'President (prev. Joint Secretary & General Body Member)',
    organization: 'Rotaract Club of TSEC',
    date: '2024 – Present',
    context:
      'President (2026–Present), Joint Secretary (2025), General Body Member (2024): leading a 100+ member organisation across teams with 150+ events delivered and ₹3 lakh+ raised.',
    href: 'https://www.rctsec.website/',
    hrefLabel: "Built and maintain the club's website",
  },
  {
    index: '04',
    label: 'Internship',
    title: 'Research Intern',
    organization: 'Thadomal Shahani Engineering College (TSEC)',
    date: 'Jun 2026 – Jul 2026',
    context:
      'Co-built ARGMT, an adaptive memory-routing architecture for RAG, as part of a research team; documented in a technical report.',
    href: 'https://github.com/nish-09/ARGMT',
    hrefLabel: 'ARGMT repo',
  },
  {
    index: '05',
    label: 'Hackathon',
    title: 'Internal Hackathon Top 5 & SIH 2026 Internal Shortlist',
    organization: 'Smart India Hackathon 2026 · TSEC',
    date: '2026',
    context:
      'Secured Top 5 at the Internal Hackathon 2026 and earned internal-round shortlisting for Smart India Hackathon 2026.',
    // TODO: Add SIH 2026 shortlist proof or project repo link if available.
  },
  {
    index: '06',
    label: 'Hackathon',
    title: 'Top 12 Teams — 8-Hour Frontend Hackathon',
    organization: 'MINITHON 2025',
    date: '2025',
    context:
      'Ranked among the Top 12 teams building and shipping a frontend application inside an 8-hour hackathon sprint.',
    // TODO: Confirm matching GitHub repo or event link for MINITHON 2025.
  },
  {
    index: '07',
    label: 'Internship',
    title: 'Frontend Development Intern',
    organization: 'Suvidha Foundation (NGO)',
    date: 'Jul 2025 – Aug 2025',
    context:
      'Built and shipped responsive frontend interfaces during a two-month NGO internship.',
    // TODO: Add Suvidha Foundation internship certificate or project link if available.
  },
];

/** Compact "More" list for verified certifications with PDF links. */
export const MORE_ACHIEVEMENTS_CONFIG: CompactAchievementItem[] = [
  {
    category: 'Certification',
    title: 'Introduction to Retrieval Augmented Generation',
    issuer: 'IBM SkillsBuild',
    date: 'Jul 2025',
    href: '/certificates/ibm-intro-to-rag.pdf',
  },
  {
    category: 'Certification',
    title: 'Ethical Considerations for Generative AI',
    issuer: 'IBM SkillsBuild',
    date: 'Jul 2025',
    href: '/certificates/ibm-ethical-generative-ai.pdf',
  },
  {
    category: 'Certification',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte, via Forage',
    date: 'Jun 2025',
    href: '/certificates/deloitte-data-analytics-simulation.pdf',
  },
  {
    category: 'Certification',
    title: 'AI for Beginners',
    issuer: 'HP LIFE',
    date: 'Jul 2025',
    href: '/certificates/hp-life-ai-for-beginners.pdf',
  },
];
