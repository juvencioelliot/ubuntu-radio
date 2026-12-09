/** Station-wide settings. OWNER: Claude. */

export const STATION_NAME = "Ubuntu Radio";

/** All schedule times are in Atlantic time (New Brunswick). */
export const STATION_TIME_ZONE = "America/Moncton";

/**
 * Audio source for the player.
 * Demo: a royalty-free file in /public/audio (no music licences yet; see PLAN.md).
 * Later: the AzuraCast stream URL, set through NEXT_PUBLIC_STREAM_URL.
 */
export const STREAM_URL =
  process.env.NEXT_PUBLIC_STREAM_URL ?? "/audio/demo-stream.mp3";
