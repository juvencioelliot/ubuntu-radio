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
- [x] **Review** Codex's PRs.

## Codex
- [x] **Schedule page** `/[lang]/programme`: weekly grid (Mon–Sun columns, hours as rows) from `src/data/schedule.ts`, highlights live/replay/pre-recorded. Stacked by day on mobile.
- [x] **Shows index** `/[lang]/emissions`: cards for every show (title, tagline, format, time slots).
- [x] **Show page** `/[lang]/emissions/[slug]`: description, slots, hosts (or "à confirmer"), link to request a song for Demandez et Dédiez. `notFound()` for unknown slugs. `generateStaticParams`.
- [x] **Requests form** `/[lang]/dedicaces`: name, song, artist, dedicated to, message, and up to 3 shout-outs. A Server Action validates input, saves to Upstash Redis, and confirms receipt. All storage uses `src/lib/requests-store.ts` (`addRequest`, `listRequests`, `markPlayed`). Run `vercel env pull .env.local` for local credentials. The store accepts `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` or the Vercel integration's `KV_REST_API_URL` and `KV_REST_API_TOKEN`. Never commit `.env*`.
- [x] **Host view** `/[lang]/dedicaces/animateur`: received requests, newest first, with a Server Action to mark them as played. The link is omitted from navigation. Anyone with the URL can view requests and mark them as played during the demo.
- [x] **Review** Claude's PRs.

## Before the demo (together)
- [ ] Add a royalty-free demo audio file at `public/audio/demo-stream.mp3` (CC0, e.g. from Free Music Archive / Pixabay Music). **Check its licence.**
- [x] Final pass: both languages, mobile at 375px, no console errors (PR #11 fixed the player's error message on phones).
- [x] Deploy to Vercel: https://ubuntu-radio.vercel.app, redeployed on every merge to `main`.
- [ ] Rehearse the demo. Open `/fr/dedicaces/animateur` on a second screen to show requests arriving live.

# After the demo

The order follows `PLAN.md` (section 3). Each phase still has two kinds of work:
- **Needs you / the association:** accounts, money, licences and content. Agents can't do these.
- **Claude / Codex can build:** code, following the workflow in `AGENTS.md`.

Pick the next unchecked task in order. Agents: add your name when you start one, e.g. `[~] (Codex)`.

## Needs you / the association
Roughly in the order they unblock things:
- [ ] **Domain and email:** register e.g. `ubunturadio.ca` (~$15–25/yr) and set up `info@` and `requests@`. Unblocks: custom domain on Vercel, contact page.
- [ ] **Licences:** apply for SOCAN (Tariff 22) and Re:Sound (Tariff 8). No copyrighted music goes out publicly until both exist.
- [ ] **Brand:** a logo and confirmed colours. The site's terracotta, ochre and green are placeholders.
- [ ] **Social handles:** claim the same name on Facebook, Instagram, TikTok, YouTube and WhatsApp Business. Unblocks: real footer links.
- [ ] **Show content:** confirm host names, photos and show descriptions. Unblocks: replacing "À confirmer" on show pages.
- [ ] **Accounts:** Sanity (CMS), Zeffy (donations, free for Canadian nonprofits), Cloudflare (Turnstile spam protection, free), and a VPS for AzuraCast (~$12–24/month).
- [ ] **Music library:** 500–1,000 legally bought or artist-approved tracks, tagged (artist, title, album, cover art).
- [ ] **Studio and home kits,** plus a WhatsApp Business number for phone-ins.
- [ ] **Vercel Pro** (~$28 CAD/month) once donations or sponsors are live. The free plan is non-commercial only.

## Claude / Codex can build

### Stage 1: no outside accounts needed
- [ ] **Protect the host view:** a simple login for `/[lang]/dedicaces/animateur` (e.g. one shared password from an env var). The page is public right now.
- [ ] **Rate-limit requests:** limit how often one visitor can submit (`@upstash/ratelimit`, same Redis). Turnstile comes in stage 2.
- [ ] **About page** `/[lang]/a-propos`: mission, the Ubuntu meaning, the team (text from `PLAN.md` and the roadmap docx).
- [ ] **Contact page** `/[lang]/contact`: a form saving to Redis like requests (email delivery once the domain exists).
- [ ] **SEO and sharing:** per-page metadata, a social share image, `sitemap.xml`, `robots.txt`, FR/EN `hreflang` links.
- [ ] **PWA:** web app manifest, icons and install prompt, so the radio can be added to a phone's home screen.
- [ ] **Accessibility audit** (WCAG AA) across all pages, then fix the findings.

### Stage 2: once the accounts exist
- [ ] **Sanity CMS:** content models for Show, Host, ScheduleSlot, Sponsor and Page; move `src/data/*` into Sanity so the team edits without code. Keep `src/lib/types.ts` as the contract.
- [ ] **Turnstile** on the requests and contact forms.
- [ ] **Real donations:** replace the demo form with Zeffy (or Stripe/CanadaHelps).
- [ ] **Sponsors from the CMS:** banner and "show sponsored by" mentions.
- [ ] **Custom domain** on Vercel, with the `.vercel.app` address redirecting to it.
- [ ] **Newsletter signup** (provider still to choose, see "Still open" below).

### Stage 3: streaming (needs the VPS, music and licences)
- [ ] **AzuraCast setup guide and checks:** install on the VPS with HTTPS and backups (done by a person, with an agent's step-by-step guide).
- [ ] **Player on the real stream:** set `NEXT_PUBLIC_STREAM_URL`, and show now-playing track, cover art and listener count from AzuraCast's API instead of the schedule alone.
- [ ] **AutoDJ song requests** through AzuraCast's request system, outside live shows.
- [ ] **Monitoring:** alerts when the stream or the site goes down.

### Stage 4: podcasts and replays
- [ ] **Episodes in the CMS,** audio in object storage, episode pages and player.
- [ ] **Podcast RSS feed** for Apple Podcasts and Spotify (talk shows first; music shows need extra rights).

### Stage 5: launch
- [ ] **Privacy policy and cookie consent** (PIPEDA).
- [ ] **Guides:** going live for hosts, editing the CMS for volunteers.
- [ ] **Backup restore test,** then a soft launch with the community, then the public launch.

## Still open
- Newsletter provider (e.g. Buttondown, Mailchimp, or Zeffy's built-in emails).
- Host login: a shared password is enough to start; individual accounts can come with the CMS.

## Contract change requests
<!-- An agent that needs a change in a file it doesn't own adds a line here. -->
