export const PublicRoutes = {
  HOME: '/',
  ABOUT: '/about',
  BLOG: '/blog',
  CAREERS: '/careers',
  CONTACT: '/contact',
  DOCS: '/docs',
  PRICING: '/pricing',
  CHANGELOG: '/changelog',
  COMMUNITY: '/community',
  SUPPORT: '/support',
  STATUS: '/status',
} as const;

export const LegalRoutes = {
  PRIVACY: '/privacy',
  TERMS: '/terms',
  COOKIES: '/cookies',
  SECURITY: '/security',
  LICENSE: '/license',
} as const;

export const HashRoutes = {
  FEATURES: '#features',
  CTA: '#cta',
} as const;

export type PublicRoute = (typeof PublicRoutes)[keyof typeof PublicRoutes];
export type LegalRoute = (typeof LegalRoutes)[keyof typeof LegalRoutes];
export type HashRoute = (typeof HashRoutes)[keyof typeof HashRoutes];
