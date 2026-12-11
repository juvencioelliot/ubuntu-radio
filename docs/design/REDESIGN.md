# Redesign: "Studio & Antenne"

Working spec for the new look. Reference: `board-studio-antenne-v4.25.webp` (sketch board, phase 4.25, approach B).
The board is a **low-resolution sketch**. Until the full-size file arrives, values below marked *provisional* are our best reading of it: build with them, through tokens, so they are easy to correct later.

Tasks and who does what: `TASKS.md`, section **Redesign**. Rules: `AGENTS.md`.

## Assets we have
In `assets/`, taken from the roadmap document (`Feuille de route - gestion de la Radio`):

| File | What | Notes |
|---|---|---|
| `logo-ubuntu-radio.png` | Full logo: map, microphone, waves, "UBUNTU RADIO" | 286 px only. Fine as a placeholder; we need a vector (SVG) for print and large sizes. |
| `waveform.png` | Sound wave | Redraw as inline SVG for the on-air card; don't ship the PNG. |
| `motif-arch.png` | Arch with a woven pattern | Possible texture or ornament. Not used on the board. |

The board's emblem is a small, simplified mark (microphone on a coloured square) beside "UBUNTU RADIO" in condensed capitals. Until someone draws it, `Logo.tsx` uses a simplified mark of our own plus the wordmark.

## Visual language
- **Paper and ink:** cream paper background, near-black ink, black blocks for "on air" moments (on-air card, footer, player).
- **Three accent colours** (red, mustard, green) used as flat squares: numbered show covers, episode numbers, a thin tricolour rule under the top bar and footer.
- **Condensed capitals** for headings, nav and time slots; a plain, readable face for body text.
- **Square corners, 1 px rules,** no shadows, no gradients.
- **Light only.** Dark mode is dropped for now (the board has none). Revisit after launch.

### Tokens (*provisional*)
Keep the existing token names so pages keep working; change the values and add the few new ones.

| Token | Value | Use |
|---|---|---|
| `--background` | `#f3ecdd` | Page (cream paper) |
| `--surface` | `#fbf7ee` | Cards, form fields |
| `--surface-2` | `#e9e0cd` | Quiet panels, table stripes |
| `--foreground` | `#16130f` | Text, rules, black blocks |
| `--muted` | `#5f574b` | Secondary text (check ≥ 4.5:1 on all three backgrounds) |
| `--border` | `#16130f` | Rules are ink, not beige |
| `--primary` | `#1f6b3b` | Green: main buttons ("Lancer le direct") |
| `--accent` | `#d9a21b` | Mustard: highlights, cover squares |
| `--live` | `#c8202f` | Red: "En direct", cover squares |
| `--ink` *(new)* | `#16130f` | Background of black blocks |
| `--ink-foreground` *(new)* | `#f3ecdd` | Text on black blocks |

Red, mustard and green are also the **show cover colours**. The board's legend seems to give one colour per family of show (roughly 1 · Paroles, 2 · Musique, 3 · Esprit: *to confirm*, the sketch is too small to read). Each show has a `family` (`talk`, `music`, `spirit`) in its data; `components/ui/family.ts` maps it to a colour and number, so a show looks the same everywhere and the mapping can change in one place.

### Type (*provisional*)
Through `next/font/google`, self-hosted:
- **Display:** Barlow Condensed (600, 700), uppercase, tight leading.
- **Body:** Barlow (400, 500, 600).
- **Figures** in times and durations: tabular numerals (`font-variant-numeric: tabular-nums`).

## Site structure: 5 views, one player
| View | Route (same in FR and EN) | Today | Replaces |
|---|---|---|---|
| En direct | `/` | Home | |
| Grille | `/grille` | `/programme` | Redirect `/programme` → `/grille` |
| Émissions & fiches | `/emissions`, `/emissions/[slug]` | Same | |
| Replays & balados | `/replays` | New | |
| Participer | `/participer` | `/dedicaces` | Redirect `/dedicaces` → `/participer`. The host view moves to `/participer/animateur`. |

`/don` stays, linked from the footer (not in the main nav).
The player is the only one: in the layout, it keeps playing across all five views.

## Shared pieces
| Piece | Where | Used by |
|---|---|---|
| Top bar: "Une radio du CPPANB", Moncton time, FR/EN | `components/layout/` | All pages |
| Header: emblem, nav of the 5 views, mobile menu | `components/layout/` | All pages |
| Footer: black, CPPANB block, nav, legal line | `components/layout/` | All pages |
| Player: Direct / Replay, volume, "back to live" | `components/player/` | All pages |
| UI primitives: `Button`, `Tag` (Rotation 24/7, Interactif, En direct), `SectionHeading`, `ShowCover`, `EpisodeNumber`, `Rule` | `components/ui/` (import from `@/components/ui`) | Everyone |

Primitives go in first, so Codex's pages and Claude's pages are built from the same parts.

Also global since R1: `h1`–`h3` use the condensed face in capitals, and every `rounded-*` class except `rounded-full` is square. Existing pages pick both up without changes.

### Data
- `Show.family`: sets the cover colour and number.
- `Episode` (`src/lib/types.ts`) and demo episodes in `src/data/episodes.ts` (`latestEpisodes`, `getEpisode`, `episodesForShow`). No audio yet: `audioUrl` is undefined, so an episode must show as "coming soon", never as playable, until R4 and real or royalty-free audio.

## Not on the site until confirmed
- **"Licence SOCAN" badge** in the top bar: only once the licence exists.
- **Real replays:** placeholder episodes use royalty-free audio only, clearly marked as demo.
- Items marked **"À confirmer"** on the board (CPPANB wording, emblem, show times, show names): keep placeholders and list them in `TASKS.md` under **Needs you**.
