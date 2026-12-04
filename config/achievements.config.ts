export interface AchievementItem {
  index: string;
  label: string;
  title: string;
  description: string;
  meta: string;
}

export const ACHIEVEMENTS_CONFIG: AchievementItem[] = [
  {
    index: '01',
    label: 'Hackathon',
    title: 'Codeissance 2026 — 4th of 40 (Industry)',
    description:
      'Placed 4th out of 40 teams in the Industry domain (only TSEC team in that domain), shipping Customer360 for wealth-management data reconciliation.',
    meta: '2026 · PS-04 Industry Track',
  },
  {
    index: '02',
    label: 'Leadership',
    title: 'President · Rotaract Club of TSEC',
    description:
      'Leading club operations, community initiatives, and cross-team execution after previously serving as Joint Secretary.',
    meta: 'Rotaract TSEC · Current',
  },
  {
    index: '03',
    label: 'Experience',
    title: 'Frontend Development Intern · Suvidha Foundation (NGO)',
    description:
      'Built and shipped responsive frontend interfaces and web deliverables during the two-month NGO internship.',
    meta: 'Jul 2025 – Aug 2025',
  },
  {
    index: '04',
    label: 'Research',
    title: 'Research Intern · [TODO: Host Organisation]',
    description:
      'Applied AI systems research engagement focused on long-context workflows and evaluation.',
    meta: 'Jun 2026 – Jul 2026 · TODO: confirm host org',
  },
];
