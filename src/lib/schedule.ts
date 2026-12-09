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

/** The next slot to start strictly after `date` (wraps around the week). */
export function getNextSlot(
  date: Date,
  slots: ScheduleSlot[] = defaultSchedule,
): { slot: ScheduleSlot; startsInMinutes: number } | undefined {
  const now = getStationTime(date);
  const nowW = weekMinute(now.day, now.minutes);
  let best: { slot: ScheduleSlot; startsInMinutes: number } | undefined;
  for (const slot of slots) {
    let diff = (weekMinute(slot.day, toMinutes(slot.start)) - nowW + MINUTES_PER_WEEK) % MINUTES_PER_WEEK;
    if (diff === 0) diff = MINUTES_PER_WEEK;
    if (!best || diff < best.startsInMinutes) best = { slot, startsInMinutes: diff };
  }
  return best;
}
