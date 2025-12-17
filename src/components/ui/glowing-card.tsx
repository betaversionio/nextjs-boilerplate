'use client';

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface GlowingCardProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function GlowingCard({ children, className, containerClassName }: GlowingCardProps) {
  return (
    <div className={cn('group relative', containerClassName)}>
      <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 blur transition duration-500 group-hover:opacity-75" />
      <div
        className={cn(
          'relative rounded-xl border border-neutral-200 bg-white p-6 transition-all duration-300 dark:border-neutral-800 dark:bg-neutral-900',
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function GlowingBorderCard({ children, className }: GlowingCardProps) {
  return (
    <div className="relative overflow-hidden rounded-xl p-[1px]">
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-75" />
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-75 blur-xl" />
      <div
        className={cn(
          'relative rounded-xl bg-background p-6',
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}
