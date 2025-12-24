import { siteConfig } from '@/config/site';
import {
  HashRoutes,
  LegalRoutes,
  PublicRoutes,
} from '@/routes';

export const mainNav = [
  {
    title: 'Features',
    href: HashRoutes.FEATURES,
  },
  {
    title: 'Docs',
    href: PublicRoutes.DOCS,
  },
  {
    title: 'Pricing',
    href: PublicRoutes.PRICING,
  },
  {
    title: 'Blog',
    href: PublicRoutes.BLOG,
  },
] as const;

export const footerLinks = {
  product: [
    { title: 'Features', href: HashRoutes.FEATURES },
    { title: 'Documentation', href: PublicRoutes.DOCS },
    { title: 'Pricing', href: PublicRoutes.PRICING },
    { title: 'Changelog', href: PublicRoutes.CHANGELOG },
  ],
  company: [
    { title: 'About', href: PublicRoutes.ABOUT },
    { title: 'Blog', href: PublicRoutes.BLOG },
    { title: 'Careers', href: PublicRoutes.CAREERS },
    { title: 'Contact', href: PublicRoutes.CONTACT },
  ],
  resources: [
    { title: 'Community', href: PublicRoutes.COMMUNITY },
    { title: 'GitHub', href: siteConfig.links.github },
    { title: 'Support', href: PublicRoutes.SUPPORT },
    { title: 'Status', href: PublicRoutes.STATUS },
  ],
  legal: [
    { title: 'Privacy', href: LegalRoutes.PRIVACY },
    { title: 'Terms', href: LegalRoutes.TERMS },
    { title: 'Security', href: LegalRoutes.SECURITY },
    { title: 'License', href: LegalRoutes.LICENSE },
  ],
} as const;
