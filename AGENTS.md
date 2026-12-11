<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Ubuntu Radio: agent guide

Read by **both Claude Code and Codex** (`CLAUDE.md` imports this file). Keep it short and current.

## Project
Community web radio, *La voix des Afro-descendants du Nouveau-Brunswick*. Full plan: `PLAN.md`.
**Status:** the demo prototype is built and live. Current work: the **Redesign** in `TASKS.md` (spec: `docs/design/REDESIGN.md`), then the rest of **After the demo**. Keep things simple: no CMS or AzuraCast until their stage comes up.

## Stack
- Next.js 16 (App Router, `cacheComponents` on), React 19, TypeScript, Tailwind CSS 4.
- **Read the docs in `node_modules/next/dist/docs/` before using a Next.js API** (see block above).
- Vercel: https://ubuntu-radio.vercel.app, deployed on every merge to `main`; each PR gets a preview link. Node 22, npm.
- Upstash Redis for dedication requests, only through `src/lib/requests-store.ts`. Local credentials: `npx vercel env pull .env.local` (never commit `.env*`).

## Commands
- `npm run dev`: local server at http://localhost:3000 (redirects to `/fr` or `/en`).
- `npm run build`: must pass before any commit.
- `npm run lint`: must pass before any commit.
- `npm test`: unit tests (Vitest, `src/**/*.test.ts`).

## Structure
```
src/
  app/[lang]/        all routes live under the locale (fr | en)
    layout.tsx       root layout: header, nav, persistent player
    page.tsx         home
  lib/types.ts       shared data contract (types)
  lib/config.ts      station settings: time zone, stream URL
  lib/i18n.ts        getLocale(), getDictionary(), t()
  lib/schedule.ts    on-air logic in station time (getCurrentSlot, getNextSlot)
  components/        layout/ (header, nav, footer), player/, and one folder per area
  data/shows.ts      show catalogue (demo data)
  data/schedule.ts   weekly schedule (demo data)
  dictionaries/      fr.json, en.json (UI strings)
  proxy.ts           redirects / to /fr or /en
public/audio/        demo audio (royalty-free only)
docs/design/         redesign spec, board and brand assets
```

## Rules
1. **Bilingual everything.** French is the default. No hard-coded UI text: add keys to **both** `fr.json` and `en.json`. Show content uses `Localized` fields.
2. **Dictionaries are namespaced** (`common`, `nav`, `home`, `player`, `schedule`, `shows`, `requests`, `donate`). Only add keys inside the namespace of the area you own, to avoid merge conflicts.
3. **Time zone:** all schedule times are `America/Moncton` (`STATION_TIME_ZONE`). Never use the server's or browser's local time for schedule logic.
4. **No copyrighted music.** Only royalty-free / CC0 audio until the SOCAN and Re:Sound licences exist.
5. Server Components by default. Add `"use client"` only for interactivity (player, forms).
6. **Pages render inside the layout's `<main>`**: don't add another `<main>`, header or footer in a page. Use the design tokens from `globals.css` (`bg-surface`, `text-muted`, `bg-primary`, `border-border`…), not raw colours. Schedule logic: use `src/lib/schedule.ts` (`getCurrentSlot`, `getNextSlot`).
7. Mobile first. The site must work well at 375px wide.
8. Accessible: semantic HTML, labels on form fields, keyboard-usable player, sufficient contrast.
9. Small, focused commits. Branch per task, named `claude/<task>` or `codex/<task>`. Never commit straight to `main`.

## File ownership (to avoid conflicts)
| Area | Owner | Files |
|---|---|---|
| Data contract & config | Claude | `src/lib/types.ts`, `src/lib/config.ts`, `src/lib/i18n.ts`, `src/data/schedule.ts`, `src/data/episodes.ts`, `next.config.ts` (anyone moving a route may add its redirect) |
| Layout, design, player, home | Claude | `src/app/[lang]/layout.tsx`, `src/app/[lang]/page.tsx`, `src/components/layout/*`, `src/components/player/*`, `src/components/home/*`, `src/components/ui/*`, `src/app/globals.css` |
| Schedule, shows & replays | Codex | `src/app/[lang]/grille/*`, `src/app/[lang]/emissions/*`, `src/app/[lang]/replays/*`, `src/components/schedule/*`, `src/components/shows/*`, `src/components/replays/*` |
| Participate (dedications, sponsorship) | Codex | `src/app/[lang]/participer/*`, `src/components/requests/*`, `src/components/participate/*`, `src/lib/requests-store.ts`, `src/lib/sponsorship-store.ts` |
| Show texts | Codex may edit text values | `src/data/shows.ts` (values only, not the structure) |

Need a change to a file you don't own? Don't edit it: add a line under **Contract change requests** in `TASKS.md`.

## Workflow
1. Pick your next unchecked task in `TASKS.md` and mark it `[~]` (in progress).
2. Start a **new branch from an up-to-date `main`** (`git fetch && git switch -c <agent>/<task> origin/main`), ideally in your own git worktree.
3. Make sure `npm run build`, `npm run lint` and `npm test` pass.
4. Mark the task `[x]`, commit and push the branch, then open a PR against `main`.
5. The other agent reviews the PR; the author fixes the findings and comments on the PR with what changed.
6. **Merge with a merge commit, then delete the branch** on GitHub and locally: `gh pr merge <n> --merge`, then `git push origin --delete <branch>` and `git fetch --prune`. **Don't use `--delete-branch`:** if the branch is checked out in a worktree, gh removes that worktree's files. The author deletes its local branch from its own worktree (`git switch --detach origin/main && git branch -D <branch>`). Finished branches must not pile up.
7. **Avoid stacked PRs.** If a PR is based on another branch, change its base to `main` (`gh pr edit <n> --base main`) **before** that branch is merged and deleted. Otherwise GitHub closes it.
