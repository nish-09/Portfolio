export type SocialPlatform =
  | 'github'
  | 'linkedin'
  | 'whatsapp'
  | 'instagram'
  | 'email';

export interface SocialLinkConfig {
  id: SocialPlatform;
  title: string;
  href: string;
  ariaLabel: string;
}

export const SOCIAL_LINKS: SocialLinkConfig[] = [
  {
    id: 'github',
    title: 'GitHub',
    href: 'https://github.com/nish-09',
    ariaLabel: 'Visit my GitHub',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nishit-parikh-390785329',
    ariaLabel: 'Connect on LinkedIn',
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    href: 'https://wa.me/917304019706',
    ariaLabel: 'Chat with me on WhatsApp',
  },
  {
    id: 'instagram',
    title: 'Instagram',
    href: 'https://instagram.com/nishitparikh_',
    ariaLabel: 'Follow on Instagram',
  },
  {
    id: 'email',
    title: 'Email',
    href: 'mailto: nishit.parikh9@gmail.com',
    ariaLabel: 'Send me an email',
  },
];
