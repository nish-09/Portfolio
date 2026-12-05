'use client';

import type { ReactNode } from 'react';

type StorySectionProps = React.ComponentPropsWithoutRef<'section'> & {
  children: ReactNode;
};

export function StorySection({ children, className, ...rest }: StorySectionProps) {
  return (
    <section className={className} {...rest}>
      {children}
    </section>
  );
}

type StoryBlockProps = React.ComponentPropsWithoutRef<'div'> & {
  children: ReactNode;
};

export function StoryBlock({ children, className, ...rest }: StoryBlockProps) {
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  );
}
