'use client';

import { GlowingEffect } from '@/components/ui/aceternity';
import { motion } from 'framer-motion';
import { Blocks, Code2, Rocket, Shield, Zap } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Built on Next.js 16 with edge runtime for blazing fast performance worldwide.',
    badge: 'Performance',
    area: 'md:[grid-area:1/1/2/7]',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Security headers, CSP, and best practices baked in from day one.',
    badge: 'Security',
    area: 'md:[grid-area:1/7/2/13]',
  },
  {
    icon: Code2,
    title: 'TypeScript First',
    description: 'Fully typed codebase with strict type checking for robust applications.',
    badge: 'Developer Experience',
    area: 'md:[grid-area:2/1/3/5]',
  },
  {
    icon: Blocks,
    title: 'Component Library',
    description: 'Pre-built UI components with shadcn/ui for rapid development.',
    badge: 'UI/UX',
    area: 'md:[grid-area:2/5/3/9]',
  },
  {
    icon: Rocket,
    title: 'Deploy Anywhere',
    description: 'Docker-ready with CI/CD pipelines. Deploy to Vercel, AWS, or any cloud.',
    badge: 'DevOps',
    area: 'md:[grid-area:2/9/3/13]',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-24 sm:py-32 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <h2 className="text-base leading-7 font-semibold" style={{ color: 'rgb(44, 109, 255)' }}>
            Everything you need
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
            Build faster, ship sooner
          </p>
          <p className="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-400">
            A complete stack with all the tools and configurations you need for modern web
            development.
          </p>
        </motion.div>

        {/* Features grid with glowing effect */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative ${feature.area}`}
              >
                <div className="group relative h-full rounded-2xl border border-neutral-200/70 bg-linear-to-br from-white via-white to-neutral-50 p-2 shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl dark:border-neutral-800 dark:from-neutral-900 dark:via-neutral-950 dark:to-black">
                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-linear-to-br from-[#2C6DFF0d] via-transparent to-[#6EE7FF14] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-[#2C6DFF22] dark:to-[#6EE7FF22]" />
                  <GlowingEffect
                    spread={48}
                    glow={false}
                    disabled={false}
                    proximity={72}
                    borderWidth={2}
                  />
                  <div className="relative flex h-full flex-col gap-5 rounded-xl bg-white/90 p-6 backdrop-blur dark:bg-neutral-950/80">
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-[#2C6DFF]/15 via-[#6EE7FF]/10 to-transparent ring-1 ring-neutral-200 dark:ring-neutral-800"
                        style={{ color: 'rgb(44, 109, 255)' }}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600 shadow-sm dark:bg-white/10 dark:text-neutral-200">
                        {feature.badge}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {feature.description}
                      </p>
                    </div>
                    <div className="mt-auto h-px w-full bg-linear-to-r from-transparent via-neutral-200 to-transparent dark:via-neutral-800" />
                    <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      <div className="h-2 w-2 rounded-full bg-emerald-400/80" />
                      Optimized for light & dark out of the box
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
