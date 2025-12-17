# AGENTS.md

Guidelines for AI agents working on this codebase.

## Project Context

- **Type**: Next.js 16 web application template
- **Purpose**: Enterprise-grade boilerplate for rapid application development
- **Owner**: BetaVersion.IO

## Agent Guidelines

### Before Making Changes

1. **Read relevant files first** - Always read existing code before modifying
2. **Understand the pattern** - Check similar files to follow established conventions
3. **Check dependencies** - Verify imports and ensure required packages exist

### Code Generation Rules

#### TypeScript

- Always use TypeScript with proper types
- Prefer interfaces over type aliases for object shapes
- Export types that may be reused

#### React Components

```typescript
// Preferred pattern
'use client'; // Only if needed

import { ComponentProps } from './types';

export function ComponentName({ prop1, prop2 }: ComponentProps) {
  return <div>...</div>;
}
```

#### Styling

- Use Tailwind CSS utility classes
- Always include dark mode variants for visual elements
- Use theme CSS variables for colors that should adapt to theme

```typescript
// Correct
className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white"

// Also correct - using theme variables
className="bg-background text-foreground"
```

### File Operations

#### Creating New Files

| File Type | Location | Naming |
|-----------|----------|--------|
| Page | `src/app/[route]/page.tsx` | `page.tsx` |
| Layout | `src/app/[route]/layout.tsx` | `layout.tsx` |
| UI Component | `src/components/ui/` | `component-name.tsx` |
| Section | `src/components/sections/` | `section-name.tsx` |
| Layout Component | `src/components/layout/` | `component-name.tsx` |
| Utility | `src/lib/` | `util-name.ts` |
| Config | `src/config/` | `config-name.ts` |
| Constants | `src/constants/` | `constant-name.ts` |

#### Modifying Existing Files

1. Read the entire file first
2. Make minimal, focused changes
3. Preserve existing code style and patterns
4. Don't add unnecessary comments or documentation

### Testing Changes

After making changes, verify by running:

```bash
pnpm type-check  # Ensure no TypeScript errors
pnpm lint        # Ensure no linting errors
pnpm build       # Ensure build succeeds
```

### Forbidden Actions

- Do not modify `package.json` dependencies without explicit request
- Do not change ESLint or Prettier configurations
- Do not remove existing functionality unless requested
- Do not add console.log statements in production code
- Do not commit `.env` files or secrets

### Common Pitfalls

1. **Tailwind v4 Dark Mode**: Uses `@custom-variant` in CSS, not `tailwind.config.ts`
2. **Client Components**: Only add `'use client'` when using hooks or browser APIs
3. **Imports**: Use `@/` path alias for `src/` directory

### Multi-Agent Coordination

When multiple agents work on this project:

1. **Scope isolation** - Each agent should work on distinct files/features
2. **No overlapping edits** - Avoid editing the same file simultaneously
3. **Clear handoffs** - Document what was done and what remains

### Quality Checklist

Before considering a task complete:

- [ ] TypeScript compiles without errors
- [ ] ESLint passes without warnings
- [ ] Dark mode works correctly
- [ ] Responsive design maintained
- [ ] No hardcoded values that should be configurable
- [ ] Follows existing code patterns

## Architecture Decisions

### Why Tailwind v4?

- CSS-first configuration
- Better performance
- Native CSS custom properties integration

### Why Next.js App Router?

- React Server Components support
- Improved data fetching
- Better SEO with metadata API

### Why pnpm?

- Faster installation
- Disk space efficient
- Strict dependency resolution

## Contact

For questions about this project, refer to:
- GitHub: https://github.com/betaversionio
- Website: https://betaversion.io
