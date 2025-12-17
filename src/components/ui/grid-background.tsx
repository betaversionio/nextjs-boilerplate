'use client';

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GridBackgroundProps {
  children: ReactNode;
  className?: string;
}

export function GridBackground({ children, className }: GridBackgroundProps) {
  return (
    <div
      className={cn(
        'relative flex min-h-screen w-full items-center justify-center bg-background bg-grid-small-black/[0.2] dark:bg-grid-small-white/[0.2]',
        className
      )}
    >
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      {children}
    </div>
  );
}

export function DotBackground({ children, className }: GridBackgroundProps) {
  return (
    <div
      className={cn(
        'relative flex min-h-screen w-full items-center justify-center bg-background bg-dot-black/[0.2] dark:bg-dot-white/[0.2]',
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      {children}
    </div>
  );
}
