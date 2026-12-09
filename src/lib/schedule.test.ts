import { describe, expect, it } from "vitest";
import { getCurrentSlot, getNextSlot, getStationTime } from "@/lib/schedule";

// Winter: Atlantic Standard Time (UTC-4). 2026-12-09 is a Wednesday.
// Summer: Atlantic Daylight Time (UTC-3). 2026-07-04 is a Saturday.

describe("getStationTime", () => {
  it("converts UTC to Moncton time in winter", () => {
    expect(getStationTime(new Date("2026-12-09T19:30:00Z"))).toEqual({ day: "wed", minutes: 15 * 60 + 30 });
  });
  it("handles daylight time and day rollover", () => {
    // 00:30 UTC Sunday = 21:30 Saturday in Moncton (UTC-3)
    expect(getStationTime(new Date("2026-07-05T00:30:00Z"))).toEqual({ day: "sat", minutes: 21 * 60 + 30 });
  });
});

describe("getCurrentSlot", () => {
  it("finds Afrobeat Top Tunes on Wednesday 15:30", () => {
    expect(getCurrentSlot(new Date("2026-12-09T19:30:00Z"))?.showSlug).toBe("afrobeat-top-tunes");
  });
  it("finds Rétro Groove Night on a summer Saturday 21:30", () => {
    expect(getCurrentSlot(new Date("2026-07-05T00:30:00Z"))?.showSlug).toBe("retro-groove-night");
  });
  it("treats the end time as exclusive", () => {
    // Wednesday 16:00 Moncton: Afrobeat has ended
    expect(getCurrentSlot(new Date("2026-12-09T20:00:00Z"))).toBeUndefined();
  });
  it("returns undefined when the autoDJ is playing", () => {
    // Wednesday 03:00 Moncton
    expect(getCurrentSlot(new Date("2026-12-09T07:00:00Z"))).toBeUndefined();
  });
  it("does not schedule Demandez et Dédiez on Sunday", () => {
    // Sunday 2026-12-13 10:30 Moncton = 14:30 UTC
    expect(getCurrentSlot(new Date("2026-12-13T14:30:00Z"))?.showSlug).toBe("meditation-spirituelle");
  });
});

describe("getNextSlot", () => {
  it("finds the next show later the same day", () => {
    // Wednesday 12:00 Moncton → Afrobeat at 15:00, in 180 min
    const next = getNextSlot(new Date("2026-12-09T16:00:00Z"));
    expect(next?.slot.showSlug).toBe("afrobeat-top-tunes");
    expect(next?.startsInMinutes).toBe(180);
  });
  it("wraps from Sunday night to Monday morning", () => {
    // Sunday 2026-12-13 22:00 Moncton = Monday 02:00 UTC
    const next = getNextSlot(new Date("2026-12-14T02:00:00Z"));
    expect(next?.slot).toMatchObject({ showSlug: "demandez-et-dediez", day: "mon" });
    expect(next?.startsInMinutes).toBe(12 * 60);
  });
  it("counts real time across the spring DST change", () => {
    // Saturday 2026-03-07 23:00 AST (UTC-4) → Sunday 10:00 ADT (UTC-3): 10 real hours
    const next = getNextSlot(new Date("2026-03-08T03:00:00Z"));
    expect(next?.slot.showSlug).toBe("meditation-spirituelle");
    expect(next?.startsInMinutes).toBe(600);
    expect(next?.startsAt.toISOString()).toBe("2026-03-08T13:00:00.000Z");
    expect(next?.inDays).toBe(1);
  });
  it("counts real time across the fall DST change", () => {
    // Saturday 2026-10-31 23:00 ADT (UTC-3) → Sunday 10:00 AST (UTC-4): 12 real hours
    const next = getNextSlot(new Date("2026-11-01T02:00:00Z"));
    expect(next?.startsInMinutes).toBe(720);
    expect(next?.startsAt.toISOString()).toBe("2026-11-01T14:00:00.000Z");
  });
  it("reports today / tomorrow / later as calendar days", () => {
    expect(getNextSlot(new Date("2026-12-09T16:00:00Z"))?.inDays).toBe(0); // Wed noon → Wed 15:00
    expect(getNextSlot(new Date("2026-12-14T02:00:00Z"))?.inDays).toBe(1); // Sun 22:00 → Mon 10:00
  });
  it("rolls over month ends", () => {
    // Thursday 2026-12-31 23:30 AST → Friday 2027-01-01 10:00
    expect(getNextSlot(new Date("2027-01-01T03:30:00Z"))?.startsAt.toISOString()).toBe("2027-01-01T14:00:00.000Z");
  });
  it("does not return the slot that starts exactly now", () => {
    // Wednesday 15:00 Moncton: Afrobeat starts now, next is Thursday's Demandez et Dédiez
    expect(getNextSlot(new Date("2026-12-09T19:00:00Z"))?.slot).toMatchObject({ showSlug: "demandez-et-dediez", day: "thu" });
  });
});
