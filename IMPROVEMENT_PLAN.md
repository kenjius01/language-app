# Lingo improvement plan

## Current state

- Next.js 16 App Router, React 19 and TypeScript.
- Tailwind CSS 4 with shadcn/Radix primitives.
- Clerk authentication, Drizzle ORM and Neon Postgres.
- Server Components query data directly through `db/queries.ts`; mutations use Server Actions.
- Zustand is limited to modal state. Learning progress is stored per challenge in Postgres.
- Existing screens: marketing, course selection, learning path, lesson player, leaderboard, quests, shop and admin CRUD.

## Main issues found

- Colors and spacing are mixed between semantic tokens and hard-coded Tailwind colors, so dark mode is incomplete.
- The authenticated shell has separate desktop/mobile navigation but inconsistent sizing and focus behavior.
- `/learn` exposes the learning path without a useful progress overview or honest states for missing activity data.
- Route loading screens use a centered spinner rather than layout-preserving skeletons; no shared route error state exists.
- Empty datasets are usually rendered as blank space.
- Baseline type-check fails because dynamic route params are typed as numbers and three generated UI components are out of sync.
- The current schema does not store activity timestamps, study duration, streaks, review strength or achievements.

## Proposed architecture

- Keep Server Components responsible for authenticated data fetching and dashboard aggregation.
- Keep interactive islands small (theme toggle, dialogs, course actions and lesson controls).
- Centralize visual decisions in CSS semantic tokens and shared UI primitives.
- Use route-level `loading.tsx` and `error.tsx`, backed by reusable page-state components.
- Add activity/streak/review entities only in their later backend phases; do not manufacture Phase 1 metrics.

## Delivery phases

1. **Interface foundation (this delivery):** design tokens, shared shell, dashboard, mobile responsiveness, dark mode, loading/error/empty states.
2. **Lesson player and exercise model (implemented):** typed exercise renderers, answer feedback, resumable local session, server-authoritative rewards and lesson summary.
3. Server-authoritative XP, streak, hearts, achievements and daily quests.
4. Smart review and spaced repetition.
5. Authentication/profile expansion.
6. Social and leaderboard expansion.
7. Content administration.
8. Database/backend hardening.
9. API security and consistency.
10. Performance.
11. Testing.
12. Developer experience and documentation.

## Phase 1 file areas

- Root styles and providers under `app/` and `components/providers/`.
- Shared primitives under `components/ui/`.
- Authenticated shell under `app/(main)/`, `components/sidebar/` and `components/element/`.
- Dashboard presentation under `components/dashboard/` and `app/(main)/learn/`.
- Small compatibility fixes required to restore lint, type-check and build.

## Risks and mitigations

- **Missing historical metrics:** show explicit unavailable/empty states until later schema phases.
- **Dark-mode regressions:** use semantic tokens rather than component-specific dark overrides.
- **Responsive regressions:** keep the existing route structure and validate the shared shell at mobile, tablet and desktop widths.
- **Next.js version drift:** follow the documentation bundled with Next.js 16.2.6 for layouts, loading and error boundaries.
- **Scope creep:** no schema migration, lesson-player rewrite, gamification logic or admin work is included in Phase 1.
