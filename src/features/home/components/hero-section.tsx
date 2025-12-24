'use client';

import { ContainerTextFlip } from '@/components/ui/aceternity';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-white text-neutral-900 dark:bg-neutral-950 dark:text-white">
      {/* Spotlight effect */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(44,109,255,0.12),transparent_55%),radial-gradient(ellipse_at_center,rgba(110,231,255,0.1),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(44,109,255,0.2),transparent_55%),radial-gradient(ellipse_at_center,rgba(110,231,255,0.16),transparent_50%)]" />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] bg-[size:4rem_4rem] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-neutral-200/70 bg-white/80 px-4 py-1.5 text-sm text-neutral-800 shadow-lg backdrop-blur dark:border-white/15 dark:bg-white/10 dark:text-white">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Introducing BetaVersion.IO
          </div>
        </motion.div>

        {/* Main heading with ContainerTextFlip */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-4xl text-center text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl md:text-6xl lg:text-7xl dark:text-white"
        >
          Build the future with
          <br />
          <span className="mt-2 inline-flex items-center gap-3">
            apps that are{' '}
            <ContainerTextFlip
              words={['faster', 'modern', 'beautiful', 'scalable']}
              interval={2500}
              textClassName="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
              animationDuration={500}
            />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 max-w-2xl text-center text-lg text-neutral-700 md:text-xl dark:text-neutral-300"
        >
          Enterprise-grade Next.js platform for developers who ship fast. Built with TypeScript,
          Tailwind CSS, and the latest web technologies.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Button
            size="lg"
            className="h-12 gap-2 rounded-lg bg-neutral-900 px-8 text-sm font-medium text-white shadow-2xl shadow-blue-500/30 transition-all hover:-translate-y-[1px] hover:bg-neutral-800 hover:shadow-blue-400/40 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
            asChild
          >
            <Link href="#features">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 gap-2 rounded-lg border-neutral-200 bg-white px-8 text-sm font-medium text-neutral-900 transition-all hover:bg-neutral-50 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            asChild
          >
            <Link
              href="https://github.com/betaversionio/nextjs-boilerplate"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-5 w-5" />
              Star on GitHub
            </Link>
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-center"
        >
          {[
            { value: '10k+', label: 'Developers' },
            { value: '50+', label: 'Components' },
            { value: '99%', label: 'Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span className="text-3xl font-bold text-[#2C6DFF]">{stat.value}</span>
              <span className="text-sm text-neutral-500 dark:text-neutral-400">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
