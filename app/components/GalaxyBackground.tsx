'use client';

import dynamic from 'next/dynamic';

const Galaxy = dynamic(() => import('./Galaxy'), { ssr: false });

export default function GalaxyBackground() {
  return (
    <Galaxy
      mouseRepulsion={true}
      mouseInteraction={true}
      density={3}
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
