'use client';

import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';
import { HashRoutes } from '@/routes';
import { motion } from 'framer-motion';
import { ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

export function CTASection() {
  return (
    <section id="cta" className="bg-white py-24 sm:py-32 dark:bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-24 text-center shadow-xl sm:px-16 dark:border-neutral-800 dark:bg-neutral-900"
        >
          {/* Simple gradient background */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#2C6DFF]/10 via-transparent to-[#6EE7FF]/10 dark:from-[#2C6DFF]/20 dark:to-[#6EE7FF]/20"
            aria-hidden="true"
          />

          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
            Ready to build something amazing?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-neutral-600 dark:text-neutral-300">
            Get started with {siteConfig.name} today and ship your next project in record time.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="h-12 rounded-lg bg-neutral-900 px-8 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100"
              asChild
            >
              <Link href={HashRoutes.FEATURES}>
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 rounded-lg border-neutral-300 bg-white px-8 text-sm font-semibold text-neutral-900 transition-all hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white dark:hover:bg-neutral-700"
              asChild
            >
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 h-5 w-5" />
                View on GitHub
              </Link>
            </Button>
          </div>

          <p className="mt-8 text-sm text-neutral-500 dark:text-neutral-400">
            MIT Licensed • Open Source • Free Forever
          </p>
        </motion.div>
      </div>
    </section>
  );
}
