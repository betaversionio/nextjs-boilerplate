export const mainNav = [
  {
    title: 'Features',
    href: '#features',
  },
  {
    title: 'Docs',
    href: '/docs',
  },
  {
    title: 'Pricing',
    href: '/pricing',
  },
  {
    title: 'Blog',
    href: '/blog',
  },
] as const;

export const footerLinks = {
  product: [
    { title: 'Features', href: '#features' },
    { title: 'Documentation', href: '/docs' },
    { title: 'Pricing', href: '/pricing' },
    { title: 'Changelog', href: '/changelog' },
  ],
  company: [
    { title: 'About', href: '/about' },
    { title: 'Blog', href: '/blog' },
    { title: 'Careers', href: '/careers' },
    { title: 'Contact', href: '/contact' },
  ],
  resources: [
    { title: 'Community', href: '/community' },
    { title: 'GitHub', href: 'https://github.com/betaversionio/nextjs-boilerplate' },
    { title: 'Support', href: '/support' },
    { title: 'Status', href: '/status' },
  ],
  legal: [
    { title: 'Privacy', href: '/privacy' },
    { title: 'Terms', href: '/terms' },
    { title: 'Security', href: '/security' },
    { title: 'License', href: '/license' },
  ],
} as const;
