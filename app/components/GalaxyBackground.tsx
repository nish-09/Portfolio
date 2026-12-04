'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useSiteReady } from './SitePreloader';

const Galaxy = dynamic(() => import('./Galaxy'), { ssr: false });

export default function GalaxyBackground() {
  const siteReady = useSiteReady();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!siteReady) return;
    const timer = globalThis.setTimeout(() => setMounted(true), 250);
    return () => globalThis.clearTimeout(timer);
  }, [siteReady]);

  if (!mounted) return null;

  return (
    <Galaxy
      mouseRepulsion={true}
      mouseInteraction={true}
      density={1.25}
      glowIntensity={0.2}
      saturation={1.0}
      hueShift={0}
      rotationSpeed={0.05}
      repulsionStrength={0.5}
      starSpeed={0.1}
      speed={0.1}
      transparent={true}
    />
  );
}
