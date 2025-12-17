export interface Technology {
  name: string;
  category: string;
}

export const technologies: Technology[] = [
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
