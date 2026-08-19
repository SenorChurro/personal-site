# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (Vite, hot reload)
npm run build     # Type-check (tsc -b) then bundle
npm run lint      # ESLint across all TS/TSX files
npm run preview   # Serve the dist/ build locally
```

There are no tests in this project.

## Architecture

Single-page React 19 portfolio site. No router — navigation is scroll-based. `App.tsx` owns the fixed navbar and renders all sections inline. Scroll position is tracked with a `useEffect` listener to highlight the active nav item.

**Sections** are rendered in order: Hero → About → Experience → Expertise → Contact → Footer. Each has a corresponding component in `src/components/`. The section IDs (`home`, `about`, `experience`, `expertise`, `contact`) are what `scrollToSection()` in `App.tsx` targets.

**Social links and contact info** (`email_address`, `linkedin_url`, `github_url`) are centralized in `src/socials.ts` — update there and it propagates to the navbar and any component that imports from it.

**Styling** uses Tailwind CSS v4 with a dark theme: `bg-black` / `bg-slate-950` alternating section backgrounds, `text-cyan-400` as the primary accent color. CSS custom properties for theming live in `src/styles/global.css`. `babel-plugin-react-compiler` is enabled in Vite config for automatic memoization — avoid manual `useMemo`/`useCallback` unless profiling shows a reason.

The shadcn/ui utility packages (`clsx`, `tailwind-merge`, `class-variance-authority`, `@radix-ui/react-slot`) are installed but not yet wired into a `cn()` helper — if adding shadcn components, create `src/lib/utils.ts` with the standard `cn` export first.
