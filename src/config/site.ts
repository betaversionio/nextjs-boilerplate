export const siteConfig = {
  name: 'BetaVersion.IO',
  description:
    'A modern, enterprise-grade Next.js application built with TypeScript and Tailwind CSS',
  url: process.env.NEXT_PUBLIC_BASE_URL || 'https://betaversion.io',
  ogImage: '/opengraph-image.png',
  links: {
    twitter: 'https://x.com/BetaVersionIO',
    github: 'https://github.com/betaversionio',
    linkedin: 'https://linkedin.com/company/betaversionio',
  },
  keywords: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Web Development',
    'Enterprise',
    'Full Stack',
  ],
  authors: [
    {
      name: 'BetaVersion.IO Team',
      url: 'https://betaversion.io',
    },
  ],
};

export type SiteConfig = typeof siteConfig;
