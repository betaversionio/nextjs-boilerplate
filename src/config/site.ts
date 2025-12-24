export const siteConfig = {
  name: 'BetaVersion.IO',
  description: 'A modern Next.js application built with TypeScript and Tailwind CSS',
  url: process.env.NEXT_PUBLIC_BASE_URL || 'https://example.com',
  ogImage: '/opengraph-image.png',
  logo: '/logo.png',
  links: {
    twitter: 'https://x.com/myapp',
    github: 'https://github.com/myapp',
    linkedin: 'https://linkedin.com/company/myapp',
  },
  keywords: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Web Development'],
  authors: [
    {
      name: 'Your Name',
      url: 'https://example.com',
    },
  ],
  contact: {
    email: 'hello@example.com',
    languages: ['English'],
  },
};

export type SiteConfig = typeof siteConfig;
