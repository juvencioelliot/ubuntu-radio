# Demo tasks (2-day prototype)

Legend: `[ ]` to do · `[~]` in progress · `[x]` done.
Each agent edits **only its own section** (keeps merges clean). Rules and file ownership: `AGENTS.md`.

Routes use the same French slugs in both languages: `/fr/programme` and `/en/programme`, etc.

## Setup (done)
- [x] Next.js app, FR/EN routing, shared types, demo data, agent guides

## Claude
- [x] **Design & layout:** colours/typography in `globals.css`, header with nav + language switcher, footer (slogan, motto, social placeholders). Mobile menu.
- [x] **Persistent player:** sticky bottom bar, play/pause, volume, keeps playing across page navigation, shows the current show, or "Ubuntu Radio · Musique en continu" when nothing is scheduled.
- [x] **On-air logic:** `getCurrentSlot(now)` and `getNextSlot(now)` in `src/lib/schedule.ts`, in America/Moncton time, with tests.
- [x] **Home page:** hero (slogan, play button), "on air now / up next", featured shows, donate call-to-action.
- [x] **Donate & sponsors placeholders:** donate page with a fake button (no payments), sponsor banner slot in the layout.
- [ ] **Review** Codex's PRs.

## Codex
- [x] **Schedule page** `/[lang]/programme`: weekly grid (Mon–Sun columns, hours as rows) from `src/data/schedule.ts`, highlights live/replay/pre-recorded. Stacked by day on mobile.
- [x] **Shows index** `/[lang]/emissions`: cards for every show (title, tagline, format, time slots).
- [x] **Show page** `/[lang]/emissions/[slug]`: description, slots, hosts (or "à confirmer"), link to request a song for Demandez et Dédiez. `notFound()` for unknown slugs. `generateStaticParams`.
- [x] **Requests form** `/[lang]/dedicaces`: name, song, artist, dedicated to, message, and up to 3 shout-outs. A Server Action validates input, saves to Upstash Redis, and confirms receipt. All storage uses `src/lib/requests-store.ts` (`addRequest`, `listRequests`, `markPlayed`). Run `vercel env pull .env.local` for local credentials. The store accepts `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` or the Vercel integration's `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Never commit `.env*`.
- [x] **Host view** `/[lang]/dedicaces/animateur`: received requests, newest first, with a Server Action to mark them as played. The link is omitted from navigation. Anyone with the URL can view requests and mark them as played during the demo.
- [ ] **Review** Claude's PRs.

## Before the demo (together)
- [ ] Add a royalty-free demo audio file at `public/audio/demo-stream.mp3` (CC0, e.g. from Free Music Archive / Pixabay Music). **Check its licence.**
- [ ] Final pass: both languages, mobile at 375px, no console errors.
- [ ] Deploy to Vercel and rehearse the demo.

## Contract change requests
<!-- An agent that needs a change in a file it doesn't own adds a line here. -->
