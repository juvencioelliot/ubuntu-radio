import { schedule as defaultSchedule } from "@/data/schedule";
import { STATION_TIME_ZONE } from "@/lib/config";
import { WEEKDAYS, type ScheduleSlot, type Time, type Weekday } from "@/lib/types";

const MINUTES_PER_DAY = 24 * 60;
const MINUTES_PER_WEEK = 7 * MINUTES_PER_DAY;

const weekdayFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: STATION_TIME_ZONE,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Day and minutes since midnight at the station (America/Moncton), whatever the device's time zone. */
export function getStationTime(date: Date): { day: Weekday; minutes: number } {
  const parts = Object.fromEntries(
    weekdayFormat.formatToParts(date).map((p) => [p.type, p.value]),
  );
  const day = parts.weekday.toLowerCase().slice(0, 3) as Weekday;
  return { day, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

/** "HH:MM" to minutes since midnight. */
export function toMinutes(time: Time): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function endMinutes(slot: ScheduleSlot): number {
  const end = toMinutes(slot.end);
  return end === 0 ? MINUTES_PER_DAY : end;
}

const weekMinute = (day: Weekday, minutes: number) =>
  WEEKDAYS.indexOf(day) * MINUTES_PER_DAY + minutes;

/** The slot on air at `date`, or undefined when the autoDJ is playing. */
export function getCurrentSlot(
  date: Date,
  slots: ScheduleSlot[] = defaultSchedule,
): ScheduleSlot | undefined {
  const now = getStationTime(date);
  return slots.find(
    (s) =>
      s.day === now.day &&
      toMinutes(s.start) <= now.minutes &&
      now.minutes < endMinutes(s),
  );
}

export interface NextSlot {
  slot: ScheduleSlot;
  /** The real instant the slot starts. */
  startsAt: Date;
  /** Real elapsed minutes until it starts (correct across DST changes). */
  startsInMinutes: number;
  /** Station calendar days from today: 0 = today, 1 = tomorrow… */
  inDays: number;
}

/** The next slot to start strictly after `date` (wraps around the week). */
export function getNextSlot(
  date: Date,
  slots: ScheduleSlot[] = defaultSchedule,
): NextSlot | undefined {
  const now = getStationTime(date);
  const nowW = weekMinute(now.day, now.minutes);
  // Pick by wall-clock distance (same order as real time within a week)…
  let best: { slot: ScheduleSlot; wallDiff: number } | undefined;
  for (const slot of slots) {
    let diff = (weekMinute(slot.day, toMinutes(slot.start)) - nowW + MINUTES_PER_WEEK) % MINUTES_PER_WEEK;
    if (diff === 0) diff = MINUTES_PER_WEEK;
    if (!best || diff < best.wallDiff) best = { slot, wallDiff: diff };
  }
  if (!best) return undefined;

  // …then resolve it to a real Moncton timestamp, so DST is accounted for.
  const startMinutes = toMinutes(best.slot.start);
  const inDays = Math.floor((now.minutes + best.wallDiff) / MINUTES_PER_DAY);
  const today = getStationDate(date);
  const startsAt = stationWallTimeToDate(
    today.year,
    today.month,
    today.day + inDays,
    Math.floor(startMinutes / 60),
    startMinutes % 60,
  );
  return {
    slot: best.slot,
    startsAt,
    startsInMinutes: Math.round((startsAt.getTime() - date.getTime()) / 60_000),
    inDays,
  };
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: STATION_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function stationParts(date: Date) {
  const p = Object.fromEntries(dateFormat.formatToParts(date).map((x) => [x.type, Number(x.value)]));
  return { year: p.year, month: p.month, day: p.day, hour: p.hour, minute: p.minute };
}

/** Station calendar date of `date`. */
function getStationDate(date: Date) {
  const { year, month, day } = stationParts(date);
  return { year, month, day };
}

/** Offset of station time from UTC at `date`, in ms (e.g. -4h in winter). */
function stationOffsetMs(date: Date): number {
  const p = stationParts(date);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute);
  return asUtc - Math.floor(date.getTime() / 60_000) * 60_000;
}

/** Converts a station wall-clock time to a real Date. Day overflow (e.g. day 32) rolls over. */
export function stationWallTimeToDate(year: number, month: number, day: number, hour: number, minute: number): Date {
  const wallAsUtc = Date.UTC(year, month - 1, day, hour, minute);
  let ts = wallAsUtc - stationOffsetMs(new Date(wallAsUtc));
  // Second pass corrects for an offset change between the guess and the result.
  ts = wallAsUtc - stationOffsetMs(new Date(ts));
  return new Date(ts);
}
