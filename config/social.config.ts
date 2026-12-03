import { SITE_CONFIG } from './site.config';

export type SocialPlatform =
  | 'github'
  | 'linkedin'
  | 'whatsapp'
  | 'instagram'
  | 'email';

export interface SocialLinkConfig {
  id: SocialPlatform;
  title: string;
  href?: string;
  ariaLabel: string;
}

const WA_CODES = [57, 49, 55, 51, 48, 52, 48, 49, 57, 55, 48, 54];
const WA_PREFILL =
  'Hi Nishit, I came across your portfolio and would like to connect.';

export function buildWhatsAppUrl(): string {
  const digits = String.fromCharCode(...WA_CODES);
  const text = encodeURIComponent(WA_PREFILL);
  return `https://wa.me/${digits}?text=${text}`;
}

export const SOCIAL_LINKS: SocialLinkConfig[] = [
  {
    id: 'github',
    title: 'GitHub',
    href: `https://github.com/${SITE_CONFIG.githubUsername}`,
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
    href: `mailto:${SITE_CONFIG.email}`,
    ariaLabel: 'Send me an email',
  },
];
