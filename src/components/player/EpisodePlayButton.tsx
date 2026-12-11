"use client";

import type { Episode } from "@/lib/types";
import { Tag } from "@/components/ui/Tag";

/**
 * Replay mode isn't built yet (TASKS.md, R4). Until then no episode is playable,
 * so this button never offers a control that does nothing.
 */
const REPLAY_ENABLED = false;

/** True when the player can play this episode right now. */
export function canPlayEpisode(episode: Episode): boolean {
  return REPLAY_ENABLED && Boolean(episode.audioUrl);
}

export interface EpisodePlayButtonLabels {
  /** Visible text, e.g. "Écouter". */
  listen: string;
  /** Shown instead of the button while the episode can't be played. */
  comingSoon: string;
}

/**
 * The one entry point from an episode row to the persistent player (contract for C4).
 * Pass the episode; the button decides whether it is playable:
 * - playable: "Écouter" hands the episode to the shared player (switches it to Replay);
 * - not playable (no audio yet, or replay mode not built): a "Bientôt disponible" label, no button.
 * Accessible name: the visible label plus the episode title, so a list of "Écouter" stays clear.
 * OWNER: Claude.
 */
export function EpisodePlayButton({
  episode,
  title,
  labels,
}: {
  episode: Episode;
  /** The episode title in the page's language, for the accessible name. */
  title: string;
  labels: EpisodePlayButtonLabels;
}) {
  if (!canPlayEpisode(episode)) {
    return <Tag>{labels.comingSoon}</Tag>;
  }
  // R4 wires this to the player (usePlayer().playEpisode). Unreachable until REPLAY_ENABLED.
  return (
    <button type="button" aria-label={`${labels.listen} : ${title}`} disabled>
      {labels.listen}
    </button>
  );
}
