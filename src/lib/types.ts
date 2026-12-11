/**
 * Shared data contract for Ubuntu Radio.
 *
 * OWNER: Claude. Both agents read these types; only the owner edits them.
 * Need a change? Add a note in TASKS.md under "Contract change requests".
 */

export const LOCALES = ["fr", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";

/** A string available in every supported language. */
export type Localized = Record<Locale, string>;

/** Days of the week, Monday first (the schedule grid's column order). */
export const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type Weekday = (typeof WEEKDAYS)[number];

/** "HH:MM", 24h clock, in the station time zone (see STATION_TIME_ZONE). */
export type Time = `${number}:${number}`;

export type ShowFormat =
  | "interactive"
  | "hit-parade"
  | "interviews"
  | "music"
  | "magazine"
  | "spiritual";

/**
 * Family of show. It sets the cover colour everywhere (red, mustard, green) and the
 * number on its cover. Provisional mapping, read from the board's legend.
 */
export const SHOW_FAMILIES = ["talk", "music", "spirit"] as const;
export type ShowFamily = (typeof SHOW_FAMILIES)[number];

export interface Show {
  /** URL id, e.g. /fr/emissions/demandez-et-dediez */
  slug: string;
  /** Show names are proper names and are not translated. */
  title: string;
  /** One-line hook used on cards and the player. */
  tagline: Localized;
  description: Localized;
  format: ShowFormat;
  family: ShowFamily;
  /** Host display names. Empty until hosts are confirmed. */
  hosts: string[];
  /** Duration in minutes. */
  durationMinutes: number;
  /** Path under /public, or undefined to use a generated placeholder. */
  image?: string;
}

export type SlotKind = "live" | "prerecorded" | "replay";

export interface ScheduleSlot {
  showSlug: Show["slug"];
  day: Weekday;
  start: Time;
  /** Exclusive. "00:00" means midnight at the end of `day`. */
  end: Time;
  kind: SlotKind;
}

/** "YYYY-MM-DD", the day an episode first aired, in the station time zone. */
export type IsoDate = `${number}-${number}-${number}`;

/** A recorded episode, available as a replay or podcast. */
export interface Episode {
  /** URL id, unique across all episodes. */
  slug: string;
  showSlug: Show["slug"];
  title: Localized;
  summary?: Localized;
  airedOn: IsoDate;
  durationMinutes: number;
  /** Path under /public or a full URL. Undefined while the audio isn't available yet. */
  audioUrl?: string;
  /** Demo data, not a real broadcast. Shown with a "demo" mention. */
  demo?: boolean;
}

/** A listener request for "Demandez et Dédiez". */
export interface DedicationRequest {
  id: string;
  /** ISO 8601 timestamp. */
  createdAt: string;
  listenerName: string;
  song: string;
  artist?: string;
  dedicatedTo?: string;
  message?: string;
  /** Up to 3 people to greet on air, as the show format allows. */
  shoutOuts: string[];
  status: "new" | "played" | "rejected";
}

/** What the player shows. In the demo it comes from schedule data, later from AzuraCast. */
export interface NowPlaying {
  show?: Show;
  slot?: ScheduleSlot;
  /** Track info when available (autoDJ). */
  track?: { title: string; artist: string; artUrl?: string };
}

/** A sponsor or advertiser shown in the sponsor banner. */
export interface Sponsor {
  name: string;
  /** Short line under the name. */
  tagline?: Localized;
  url?: string;
  /** Path under /public. */
  logo?: string;
}
