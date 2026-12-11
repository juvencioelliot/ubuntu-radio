import type { Episode } from "@/lib/types";

/**
 * Demo episodes for the "Replays & balados" view, taken from the "Studio & Antenne" board.
 * OWNER: Claude (structure). Codex may edit text values.
 *
 * No audio yet: `audioUrl` stays undefined until we have recorded, cleared episodes
 * (or a royalty-free placeholder). Pages show these as "coming soon", never as playable.
 */
export const episodes: Episode[] = [
  {
    slug: "intelect-cybersecurite-identite-numerique",
    showSlug: "intelect",
    title: {
      fr: "Cybersécurité : protéger son identité numérique",
      en: "Cybersecurity: protecting your digital identity",
    },
    summary: {
      fr: "Mots de passe, arnaques et réseaux sociaux : les bons réflexes pour garder la main sur ses données.",
      en: "Passwords, scams and social media: good habits to stay in control of your data.",
    },
    airedOn: "2026-12-04",
    durationMinutes: 46,
    demo: true,
  },
  {
    slug: "entre-deux-mondes-grandir-a-moncton",
    showSlug: "entre-deux-mondes",
    title: {
      fr: "Grandir à Moncton, rêver en deux langues",
      en: "Growing up in Moncton, dreaming in two languages",
    },
    summary: {
      fr: "Des jeunes de la diaspora racontent l'école, l'identité et le bilinguisme au quotidien.",
      en: "Young people from the diaspora talk about school, identity and everyday bilingualism.",
    },
    airedOn: "2026-12-03",
    durationMinutes: 57,
    demo: true,
  },
  {
    slug: "entre-deux-mondes-entreprendre-ici",
    showSlug: "entre-deux-mondes",
    title: {
      fr: "Entreprendre ici, garder le lien avec là-bas",
      en: "Starting a business here, staying connected back home",
    },
    summary: {
      fr: "Trois entrepreneurs du Nouveau-Brunswick parlent de leurs projets et de leurs racines.",
      en: "Three New Brunswick entrepreneurs talk about their projects and their roots.",
    },
    airedOn: "2026-11-27",
    durationMinutes: 54,
    demo: true,
  },
];

/** Most recent first. Pass a limit to get only the latest few. */
export function latestEpisodes(limit?: number, list: Episode[] = episodes): Episode[] {
  const sorted = [...list].sort((a, b) => b.airedOn.localeCompare(a.airedOn));
  return limit === undefined ? sorted : sorted.slice(0, limit);
}

export function getEpisode(slug: string): Episode | undefined {
  return episodes.find((e) => e.slug === slug);
}

export function episodesForShow(showSlug: string): Episode[] {
  return latestEpisodes().filter((e) => e.showSlug === showSlug);
}
