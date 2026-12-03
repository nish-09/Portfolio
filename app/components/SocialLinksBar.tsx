'use client';

import type { ReactNode } from 'react';
import { SiGithub, SiWhatsapp, SiInstagram } from 'react-icons/si';
import { FiMail, FiLinkedin } from 'react-icons/fi';
import LogoLoop, { type LogoItem } from './LogoLoop';
import {
  SOCIAL_LINKS,
  buildWhatsAppUrl,
  type SocialPlatform,
} from '@/config/social.config';

const PLATFORM_ICONS: Record<SocialPlatform, ReactNode> = {
  github: <SiGithub />,
  linkedin: <FiLinkedin />,
  whatsapp: <SiWhatsapp />,
  instagram: <SiInstagram />,
  email: <FiMail />,
};

export default function SocialLinksBar() {
  const logos: LogoItem[] = SOCIAL_LINKS.map((item) => ({
    node: PLATFORM_ICONS[item.id],
    title: item.title,
    href: item.href,
    ariaLabel: item.ariaLabel,
    onClick:
      item.id === 'whatsapp'
        ? () => {
            window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
          }
        : undefined,
  }));

  return (
    <LogoLoop
      logos={logos}
      speed={80}
      direction="left"
      logoHeight={46}
      gap={52}
      hoverSpeed={20}
      scaleOnHover
      fadeOut
      fadeOutColor="transparent"
      ariaLabel="Social media links"
    />
  );
}
