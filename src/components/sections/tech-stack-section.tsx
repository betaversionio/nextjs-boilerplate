'use client';

import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/animations';

const technologies = [
  { name: 'Next.js 16', category: 'Framework' },
  { name: 'React 19', category: 'Library' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'shadcn/ui', category: 'Components' },
  { name: 'Docker', category: 'Container' },
  { name: 'GitHub Actions', category: 'CI/CD' },
  { name: 'ESLint', category: 'Linting' },
  { name: 'Prettier', category: 'Formatting' },
  { name: 'pnpm', category: 'Package Manager' },
];

export function TechStackSection() {
  return (
    <section className="border-y bg-neutral-50/50 px-6 py-24 dark:bg-neutral-900/50 md:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-base font-semibold leading-7"
            style={{ color: 'rgb(44, 109, 255)' }}
          >
            Tech Stack
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Built with modern technologies
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
            Leveraging the best tools in the ecosystem for optimal developer experience and
            performance.
          </p>
        </motion.div>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              variants={staggerItem}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="group flex items-center gap-3 rounded-lg border border-neutral-200 bg-white px-6 py-3 shadow-sm transition-all hover:border-[#2C6DFF]/50 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-[#2C6DFF]/50">
                <span className="font-semibold text-neutral-900 dark:text-white">{tech.name}</span>
                <Badge variant="secondary" className="text-xs">
                  {tech.category}
                </Badge>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
