'use client';

import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface PageHeroProps {
  title: string;
  highlightedText?: string;
  description: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHero({
  title,
  highlightedText,
  description,
  className,
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-neutral-200 bg-white pt-32 pb-20 text-neutral-900 md:pt-40 md:pb-28 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white',
        className
      )}
    >
      {/* Spotlight effect */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(44,109,255,0.12),transparent_55%),radial-gradient(ellipse_at_center,rgba(110,231,255,0.1),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(44,109,255,0.2),transparent_55%),radial-gradient(ellipse_at_center,rgba(110,231,255,0.16),transparent_50%)]" />
      </div>

      {/* Grid background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl md:text-6xl dark:text-white">
            {title}{' '}
            {highlightedText && (
              <span className="bg-gradient-to-r from-[#2C6DFF] to-[#6EE7FF] bg-clip-text text-transparent">
                {highlightedText}
              </span>
            )}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600 md:text-xl dark:text-neutral-300">
            {description}
          </p>

          {children && <div className="mt-10">{children}</div>}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent dark:from-neutral-950" />
    </section>
  );
}
