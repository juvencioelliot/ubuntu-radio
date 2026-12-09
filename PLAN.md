# Ubuntu Radio — Build Plan

> *La voix des Afro-descendants du Nouveau-Brunswick* · Éduquer – Informer – Divertir

Source: `Feuille de route - gestion de la Radio-1-1.docx`

**Guiding principle:** start simple and adjust as the radio grows. Use the smallest setup that works, and add complexity only when real needs show up (more listeners, more shows, more revenue).

## 1. Decisions so far

| Topic | Decision |
|---|---|
| Scope | Website **and** streaming infrastructure (24/7 autoDJ + live hosts) |
| Languages | Bilingual — French (default) + English |
| Launch features | Live player + schedule · Requests & dedications · Podcasts/replays · Donations, sponsors, newsletter |
| Maintainers | Developer handles tech; volunteers manage content through an admin panel |
| Hosting budget | ~$30–100 CAD / month |
| Timeline | No fixed date — quality first |
| Mobile | Installable mobile website (PWA) first; native apps later if needed |
| Live hosts | Both: shared studio when available, home setups otherwise |
| Phone-in | WhatsApp / VoIP number + website request form |
| Website hosting | Vercel Pro (~$28 CAD/mo) |
| Licences | SOCAN ❌ and Re:Sound ❌ — both to obtain (Phase 0) |
| Starting point | **From scratch.** No domain, logo, music library or social media yet |

## 2. Proposed architecture

```
 Hosts (studio / home)            Volunteers / staff
   │ live via BUTT / Mixxx           │ edit shows, schedule, episodes, sponsors
   ▼                                 ▼
┌──────────────────────┐      ┌──────────────────────┐
│ AzuraCast (VPS)      │      │ Headless CMS          │
│ Liquidsoap autoDJ    │      │ (Sanity, bilingual)   │
│ Icecast + HLS stream │      └──────────┬───────────┘
│ Now-playing API      │                 │
│ Song-request API     │                 │
└──────────┬───────────┘                 │
           ▼                             ▼
        ┌──────────────────────────────────────┐
        │ Website — Next.js (FR / EN, PWA)     │
        │ persistent player · schedule · shows │
        │ requests · podcasts · donate · ads   │
        └──────────────────────────────────────┘
```

**Why these choices**

- **AzuraCast** (free, open source, Docker): one install gives the autoDJ, scheduled playlists, live DJ accounts, jingle/ad rotation ("every N songs"), listener stats, a now-playing API and song requests. No need to assemble Icecast + Liquidsoap by hand.
- **Next.js**: a persistent player that keeps playing while visitors browse, built-in FR/EN routing, good SEO, and works as a PWA.
- **Sanity CMS**: a hosted, friendly editor for non-technical volunteers. It supports bilingual fields, and its free tier is enough to start.
- **Time zone**: all schedules use `America/Moncton` (Atlantic time).

**Estimated monthly cost (CAD)**

| Item | Est. |
|---|---|
| VPS for AzuraCast, 4 vCPU / 8 GB, Canadian datacentre if possible | $30–50 |
| Website hosting (Vercel Pro) | ~$28 |
| Storage for podcast audio (Bunny / Backblaze) | $1–5 |
| Sanity, newsletter (Brevo/Mailchimp free tier), analytics (Plausible/Umami) | $0–15 |
| Domain | ~$2 |
| **Total** | **~$60–100** |

> **Not included: licence fees.** SOCAN and Re:Sound charge on top of hosting, with minimum fees plus amounts based on revenue or listening. Check their current rates and add them to the budget before the board approves it.

### Weekly schedule (conflicts resolved)

All times are Atlantic time. Hours with no show are filled by the autoDJ.

| Show | Day | Time | Type |
|---|---|---|---|
| Demandez et Dédiez | Mon–Sat | 10:00–11:00 | Live, call-ins + requests from the site |
| Intelect | Tue | 19:00–20:00 | Pre-recorded |
| Afrobeat Top Tunes | Wed | 15:00–16:00 | Hit parade |
| ↳ replay | Sat | 19:00–20:00 | |
| Entre Deux Mondes | Thu | 19:00–20:00 | Interviews |
| ↳ replay | Sun | 14:00–15:00 | |
| Rétro Groove Night | Sat | 21:00–23:00 | Music show |
| Méditation Spirituelle | Sun | 10:00–11:30 | Pre-recorded |

The shows in Annexe 3 ("Voix et Perspectives", "Cuisine et Tradition"…) are treated as **future ideas**. The CMS lets them be added later without code.

> **The schedule lives in two places.** The website's program grid comes from the CMS. What actually airs and when (autoDJ playlists, replays, pre-recorded shows, live DJ slots) is set in AzuraCast. Any schedule change must be made in **both**. That's acceptable at this size; if it becomes a chore, a later step can sync them automatically.

## 3. Roadmap

### Phase 0 — Foundations
Ubuntu Radio is starting from scratch, so this phase creates everything else depends on.

- **Name and domain:** check availability and register a domain (e.g. `ubunturadio.ca`, ~$15–25/yr). A `.ca` needs a Canadian person or organisation, which the association qualifies as. Set up email on the domain (e.g. `info@`, `requests@`).
- **Brand identity:** a simple logo, 2–3 colours and fonts. A local designer, a volunteer, or a simple Canva start is enough; it can be refined later.
- **Social media:** claim the same handle everywhere (Facebook, Instagram, TikTok, YouTube, WhatsApp Business).
- **Music library** (needed before the 24/7 stream can start):
  - Buy tracks legally in good quality (Bandcamp, Qobuz, Beatport, iTunes), organised by show and genre: Afrobeat, Rétro, Gospel, etc.
  - Invite local and diaspora artists to submit their music, with written permission.
  - Aim for ~500–1,000 tracks to start, so the autoDJ doesn't repeat too often.
  - Tag every file correctly (artist, title, album, cover art). AzuraCast shows this on the site and uses it for licence reporting.
- **Licences (must be in place before music goes out publicly):**
  - **SOCAN:** webcasting licence (Tariff 22), for songwriters and publishers.
  - **Re:Sound:** webcasting licence (Tariff 8), for performers and record labels.
  - Both base fees on revenue and/or listening, with minimum fees. Check the current rates on their sites and budget for them.
  - Keep playlist logs. AzuraCast records every track played, which covers the reporting.
  - Until the licences arrive, the stream can be built and tested privately, or play only music with direct artist permission. On-demand replays of *music* shows may need further rights. Talk shows such as Entre Deux Mondes and Intelect are fine as podcasts.
- **Studio kit:** mixer, mics and a laptop running Mixxx/BUTT. A **home kit list** for hosts: USB mic, headphones, BUTT.
- **Phone-in:** a dedicated WhatsApp Business number on a studio phone/tablet, routed into the mixer, plus the same number for voice notes.
- Create the accounts: VPS, Sanity, Vercel, GitHub repo, email.

### Phase 1 — Streaming core ✅ *milestone: 24/7 stream online*
- Install AzuraCast on the VPS with HTTPS and automatic backups.
- Upload the music library and organise playlists by genre and era (Afrobeat, Rétro, Gospel…).
- Add station IDs and jingles, plus an ad/sponsor spot rotation.
- Create a live-DJ account for each host and test going on air with BUTT or Mixxx.
- Schedule the pre-recorded shows (Intelect, Méditation Spirituelle) and the replays.

### Phase 2 — Website MVP ✅ *milestone: public site with live listening*
- Design: home, player, schedule, shows, about, contact. FR/EN with a language switcher.
- CMS content models: `Show`, `Host`, `ScheduleSlot`, `Episode`, `Sponsor`, `Page`, `Post`.
- **Persistent player:** play/pause, volume, now-playing title and cover art, current show and host.
- **Weekly schedule grid** built from the CMS, highlighting "on air now".
- **Show pages:** description, host, time slot, replays.

### Phase 3 — Interaction & revenue
- **Requests & dedications form:** name, song, dedication, up to 3 shout-outs (matching the show's format). Spam protection with Cloudflare Turnstile and rate limiting.
- **Host dashboard:** a simple live page where the host sees incoming requests during "Demandez et Dédiez" and marks them as played.
- Song requests during autoDJ hours through AzuraCast's request system.
- **Donations:** Zeffy (free for Canadian nonprofits) or Stripe/CanadaHelps.
- **Sponsors:** banner slots and "show sponsored by" mentions, all managed in the CMS.
- **Newsletter** signup form.

### Phase 4 — Podcasts / replays
- Volunteers upload episodes in the CMS. Audio goes to object storage.
- Episode pages, a player and an RSS feed for Apple Podcasts and Spotify.

### Phase 5 — Launch readiness
- PWA install, SEO, social sharing previews, accessibility (WCAG AA).
- Privacy policy and cookie consent (PIPEDA).
- Monitoring and alerts (stream down, server down), plus a backup restore test.
- Training: one short guide for hosts (going live) and one for volunteers (CMS).
- Soft launch with the community, then the public launch.

### Later (post-launch)
Premium subscriptions (ad-free, exclusive content), merch store, native mobile apps, live chat, paid virtual events, a referral program and a full sponsor/ads reporting dashboard.

## 4. Still open

Nothing blocking. New questions will be added here as they come up.
