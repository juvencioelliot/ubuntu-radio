import { describe, expect, it } from "vitest";
import type { ScheduleSlot, Weekday } from "@/lib/types";
import { formatWhen } from "./ShowCard";

const short: Record<Weekday, string> = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" };
const slot = (day: Weekday, start = "10:00"): ScheduleSlot =>
  ({ showSlug: "x", day, start, end: "11:00", kind: "live" }) as ScheduleSlot;

describe("formatWhen", () => {
  it("collapses consecutive days with the same start", () => {
    expect(formatWhen(["mon", "tue", "wed", "thu", "fri", "sat"].map((d) => slot(d as Weekday)), short)).toBe("Mon–Sat · 10:00");
  });
  it("lists slots when one start time differs", () => {
    const slots = [slot("mon"), slot("tue"), slot("wed", "12:00")];
    expect(formatWhen(slots, short)).toBe("Mon · 10:00, Tue · 10:00, Wed · 12:00");
  });
  it("lists slots when days are not consecutive", () => {
    expect(formatWhen([slot("mon"), slot("wed"), slot("fri")], short)).toBe("Mon · 10:00, Wed · 10:00, Fri · 10:00");
  });
  it("lists a single slot", () => {
    expect(formatWhen([slot("wed", "15:00")], short)).toBe("Wed · 15:00");
  });
});
