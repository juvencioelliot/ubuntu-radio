import type { ShowFamily } from "@/lib/types";

/**
 * Colour and number of each show family, used by ShowCover and EpisodeNumber.
 * Provisional mapping from the board's legend (1 · Paroles, 2 · Musique, 3 · Esprit).
 */
export const FAMILY_STYLE: Record<ShowFamily, { number: 1 | 2 | 3; className: string }> = {
  talk: { number: 1, className: "bg-secondary text-secondary-foreground" },
  music: { number: 2, className: "bg-accent text-accent-foreground" },
  spirit: { number: 3, className: "bg-primary text-primary-foreground" },
};

const BY_NUMBER: ShowFamily[] = ["talk", "music", "spirit"];

/** Family for a list position (1 → red, 2 → mustard, 3 → green, 4 → red…). */
export function familyForPosition(n: number): ShowFamily {
  return BY_NUMBER[(((n - 1) % 3) + 3) % 3];
}
