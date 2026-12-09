import type { ScheduleSlot, Weekday } from "@/lib/types";

/**
 * Weekly schedule (Atlantic time), as agreed in PLAN.md.
 * Hours with no slot are filled by the autoDJ.
 * OWNER: Claude.
 */
const MON_TO_SAT: Weekday[] = ["mon", "tue", "wed", "thu", "fri", "sat"];

export const schedule: ScheduleSlot[] = [
  ...MON_TO_SAT.map(
    (day): ScheduleSlot => ({
      showSlug: "demandez-et-dediez",
      day,
      start: "10:00",
      end: "11:00",
      kind: "live",
    }),
  ),
  { showSlug: "intelect", day: "tue", start: "19:00", end: "20:00", kind: "prerecorded" },
  { showSlug: "afrobeat-top-tunes", day: "wed", start: "15:00", end: "16:00", kind: "live" },
  { showSlug: "afrobeat-top-tunes", day: "sat", start: "19:00", end: "20:00", kind: "replay" },
  { showSlug: "entre-deux-mondes", day: "thu", start: "19:00", end: "20:00", kind: "live" },
  { showSlug: "entre-deux-mondes", day: "sun", start: "14:00", end: "15:00", kind: "replay" },
  { showSlug: "retro-groove-night", day: "sat", start: "21:00", end: "23:00", kind: "live" },
  { showSlug: "meditation-spirituelle", day: "sun", start: "10:00", end: "11:30", kind: "prerecorded" },
];

export function slotsForShow(slug: string): ScheduleSlot[] {
  return schedule.filter((s) => s.showSlug === slug);
}
