export interface AchievementItem {
  icon: string;
  title: string;
  description: string;
  image: string;
}

export const ACHIEVEMENTS_CONFIG: AchievementItem[] = [
  {
    icon: '🌟',
    title: 'Open Source Contributor',
    description: 'Contributed to multiple repositories across the ecosystem',
    image: 'https://picsum.photos/seed/opensource/800/600?grayscale',
  },
  {
    icon: '🧠',
    title: '500+ LeetCode Problems',
    description: 'Solved 500+ algorithm and data-structure challenges',
    image: 'https://picsum.photos/seed/leetcode/800/600?grayscale',
  },
  {
    icon: '🏆',
    title: 'Hackathon Winner',
    description: '1st place at a competitive hackathon build sprint',
    image: 'https://picsum.photos/seed/hackathon/800/600?grayscale',
  },
  {
    icon: '⚔️',
    title: 'GitHub Knight Badge',
    description: 'Top 5% active contributor on competitive platforms',
    image: 'https://picsum.photos/seed/github/800/600?grayscale',
  },
  {
    icon: '💻',
    title: 'Full-Stack Developer',
    description: 'Built end-to-end web applications from UI to deployment',
    image: 'https://picsum.photos/seed/fullstack/800/600?grayscale',
  },
];
