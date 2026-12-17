# Portfolio conventions

A React, TypeScript, Vite and Tailwind v4 portfolio with shadcn (`base-nova` on Base UI) and Tabler icons, deployed on Cloudflare Pages. Newer user instructions win.

## Comments

- New code has no comments: no line, block, JSDoc or JSX comments, in TypeScript, CSS or HTML. The code explains itself through names, small functions and file layout.
- Existing comments in older code may stay until that code is rewritten.
- This includes `ponytail:` comments. Ponytail stays on for keeping code minimal, but any shortcut it would mark goes in the reply as one line, never in the code.

## UI review

- Before finishing UI work, check the changed components against the `web-design-guidelines` skill (`.claude/skills/web-design-guidelines`) and fix what applies: labels for screen readers, focus states, keyboard use, touch targets, reduced motion.

## Naming

- Every variable, function, parameter, constant, type and CSS custom property gets a descriptive name that says what it holds or does: `spotlightVelocity`, not `vel`; `animationFrameId`, not `raf`; `paintSpotlight`, not `put`; `--spotlight-x`, not `--mx`.
- No single letters or abbreviations, including loop variables, callback parameters and event arguments (`event`, not `e`; `axis`, not `k`). Well-known acronyms like `id`, `url` and `api` are fine.
- Name magic numbers as constants with their unit when there is one (`PULL_REACH_PX`, `LONGEST_FRAME_SECONDS`).
- Event handlers are `handle<Event>`; booleans read as questions (`hasFinePointer`, `prefersReducedMotion`).

## Keep it simple

- Write the plainest code and styling that gets the visible result. Use standard Tailwind utilities (`p-5`, `gap-4`, `border-border`) before arbitrary values (`pb-[calc(...)]`, `shadow-[inset_...]`), and arbitrary values only when no utility fits.
- Don't handle cases the app doesn't have yet. Add browser or device edge-case handling (safe-area insets, vendor prefixes, fallbacks) only when the page actually needs it, and check first that it takes effect: `env(safe-area-inset-*)` is 0 without `viewport-fit=cover`.
- One class per job: don't stack `max()`, `calc()` or variants to cover cases nobody asked for.
- If a simpler version looks the same, use it. When unsure, ship the simple version and mention the edge case in one line instead of coding it.

## Code layout

- One blank line between the steps of a function: input and validation, lookups, checks, writes, return. Lines of the same step stay together.
- No double blank lines, and no blank line right after an opening brace or right before a closing one.
- Break long chains (builders, class lists, queries) across lines.

## Imports

- Groups in this order, with no blank lines between them: React; other packages; `@/lib` and `@/hooks`; `@/components`; icons last.
- Sort alphabetically by path within each group, and keep `import type` in its group.
- Always import local files with `@/` paths, never `./` or `../`.

## Files and folders

- Composition lives in `src/App.tsx`, startup in `src/main.tsx`, and tokens and global styles in `src/index.css`.
- Shared UI goes in `src/components/`, client logic and integrations in `src/lib/`, and hooks in `src/hooks/`. Server code stays in `functions/`, never in client modules.
- `src/components/ui/` holds shadcn components only, added with the CLI and adapted in place; custom components go elsewhere in `src/components/`. Keep `lib/utils.ts` and `hooks/` at the `components.json` paths.
- Kebab-case filenames that match the component, without repeating the folder name: `<feature>.tsx`, `<feature>.data.ts`, `<feature>.utils.ts`, `use-<purpose>.ts`.
- Create only the files a feature needs. Prototype HTML pages never go in `public/`.

## Tests and checks

- Tests cover real logic only (such as the contact schema), never UI. They live in `tests/*.test.ts` and run with `bun test`.
- Run `npm run build` after every change, and `npm run lint` before finishing.
- Test servers run on port 8799, never 8788, and are stopped afterwards.
