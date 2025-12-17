import {
  Zap,
  Shield,
  Code2,
  Blocks,
  Palette,
  Rocket,
  Database,
  Lock,
  GitBranch,
  type LucideIcon,
} from 'lucide-react';

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  badge: string;
}

export const features: Feature[] = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Built on Next.js 16 with edge runtime for blazing fast performance worldwide.',
    badge: 'Performance',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Security headers, CSP, and best practices baked in from day one.',
    badge: 'Security',
  },
  {
    icon: Code2,
    title: 'TypeScript First',
    description: 'Fully typed codebase with strict type checking for robust applications.',
    badge: 'Developer Experience',
  },
  {
    icon: Blocks,
    title: 'Component Library',
    description: 'Pre-built UI components with shadcn/ui for rapid development.',
    badge: 'UI/UX',
  },
  {
    icon: Palette,
    title: 'Beautiful Design',
    description: 'Modern, accessible design system with dark mode support out of the box.',
    badge: 'Design',
  },
  {
    icon: Rocket,
    title: 'Deploy Anywhere',
    description: 'Docker-ready with CI/CD pipelines. Deploy to Vercel, AWS, or any cloud.',
    badge: 'DevOps',
  },
  {
    icon: Database,
    title: 'Database Ready',
    description: 'Configured for Prisma, Drizzle, or your favorite ORM.',
    badge: 'Backend',
  },
  {
    icon: Lock,
    title: 'Auth Included',
    description: 'Authentication patterns ready for NextAuth, Clerk, or custom solutions.',
    badge: 'Authentication',
  },
  {
    icon: GitBranch,
    title: 'Git Workflows',
    description: 'Pre-configured GitHub Actions for testing, linting, and deployment.',
    badge: 'Automation',
  },
];
