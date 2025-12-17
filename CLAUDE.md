# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this codebase.

## Project Overview

This is a Next.js 16 boilerplate template by BetaVersion.IO, built with React 19, TypeScript, and Tailwind CSS v4.

## Essential Commands

```bash
pnpm dev          # Start development server (http://localhost:3000)
pnpm build        # Build for production
pnpm lint         # Run ESLint
pnpm lint:fix     # Fix ESLint errors
pnpm format       # Format with Prettier
pnpm type-check   # TypeScript type checking
```

## Architecture

### Directory Structure

- `src/app/` - Next.js App Router pages and layouts
- `src/components/ui/` - Base reusable UI components (Button, Card, Badge, etc.)
- `src/components/layout/` - Layout components (Navigation, Footer, ThemeProvider, ThemeToggle)
- `src/components/sections/` - Page sections (HeroSection, FeaturesSection, CTASection)
- `src/components/aceternity/` - Aceternity UI animated components
- `src/config/` - Application configuration (site.ts, navigation.ts)
- `src/constants/` - Static data (features.ts, technologies.ts)
- `src/lib/` - Utility functions (utils.ts, animations.ts)

### Key Technologies

- **Tailwind CSS v4**: Uses CSS-based configuration with `@theme` directive in `globals.css`
- **Dark Mode**: Implemented via `next-themes` with class-based switching
- **Animations**: Framer Motion for page transitions and micro-interactions
- **UI Primitives**: Radix UI for accessible components

## Code Style Guidelines

### Component Patterns

- Use `'use client'` directive only when necessary (hooks, browser APIs)
- Prefer named exports for components
- Keep components in dedicated files, not inline

### Styling

- Use Tailwind utility classes for styling
- Dark mode: Use `dark:` variant (e.g., `bg-white dark:bg-neutral-950`)
- Theme colors: Use CSS variables (`hsl(var(--background))`) for theme-aware colors
- Animation utilities are in `src/lib/animations.ts`

### File Naming

- Components: PascalCase (`HeroSection.tsx`)
- Utilities: camelCase (`utils.ts`)
- Constants: camelCase (`features.ts`)

## Important Configurations

### Tailwind v4 Dark Mode

Dark mode is configured in `src/app/globals.css`:
```css
@custom-variant dark (&:where(.dark, .dark *));
```

### Theme Variables

CSS custom properties for theming are defined in `globals.css` under `:root` (light) and `.dark` (dark) selectors.

### Path Aliases

```typescript
@/* -> src/*
```

## Common Tasks

### Adding a New Page

1. Create file in `src/app/[route]/page.tsx`
2. Export a default React component
3. Add metadata export for SEO

### Adding a New Component

1. Create in appropriate directory (`ui/`, `sections/`, `layout/`)
2. Use existing components as templates
3. Follow the established pattern with TypeScript interfaces

### Modifying Theme Colors

Edit CSS variables in `src/app/globals.css` under `:root` and `.dark` selectors.

## Testing

Tests are not yet configured. Placeholder scripts exist in `package.json`.

## Notes

- Node.js >= 20.0.0 required
- pnpm >= 9.0.0 required
- Husky hooks run on commit (commitlint, formatting)
