export const FEATURE_FLAGS = {
  showResearch: false,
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
  resumeHref: '/resume.pdf',
  resumeFilename: 'Nishit_Parikh_Resume.pdf',
  hero: {
    tagline: 'Full Stack Developer · Creative Engineer',
    roleLines: [
      'Building immersive digital experiences',
      'with clean code & cinematic craft.',
    ],
  },
  about: {
    paragraphs: [
      'I’m a code-curious AI & Data Science student who turns caffeine + curiosity into clean, functional web apps.',
      'I build with React, JavaScript, Tailwind, Node.js, and whatever else helps bring ideas to life.',
      'Currently leveling up in full-stack dev + DSA, while shipping projects that don’t just work but feel right.',
      'I like building things that look cool, run smooth, and actually solve problems.',
      'Less talk, more build.',
    ],
    tags: [
      'Artificial Intelligence',
      'Data Science',
      'Full-Stack Development',
    ],
  },
  contact: {
    eyebrow: "Let's build something",
    heading: 'Connect with Me',
    subtitle:
      "I'm always open to new ideas, collaborations, or a simple hello. Reach out through any of the channels below.",
    enquiryEyebrow: 'Official enquiry',
    enquiryHeading: 'Work with me',
    enquirySubtitle:
      'Send a message for collaborations, freelance work, or hiring — no account required.',
  },
} as const;
