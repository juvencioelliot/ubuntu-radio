"use client";

import { useEffect, useState } from "react";
import { STATION_TIME_ZONE } from "@/lib/config";
import { getCurrentSlot, getNextSlot } from "@/lib/schedule";
import type { ScheduleSlot } from "@/lib/types";

const REFRESH_MS = 30_000;

export interface OnAir {
  current?: ScheduleSlot;
  next?: ScheduleSlot;
  /** Days from today (station time) to the next slot: 0 = today, 1 = tomorrow… */
  nextInDays?: number;
}

/**
 * What is on air, recomputed every 30 s.
 * Undefined until mounted, so server and client HTML match.
 */
export function useOnAir(): OnAir | undefined {
  const [state, setState] = useState<OnAir>();
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const next = getNextSlot(now);
      setState({
        current: getCurrentSlot(now),
        next: next?.slot,
        nextInDays: next ? daysUntil(now, next.startsInMinutes) : undefined,
      });
    };
    update();
    const id = setInterval(update, REFRESH_MS);
    return () => clearInterval(id);
  }, []);
  return state;
}

function daysUntil(now: Date, minutes: number): number {
  // Compare calendar days in station time.
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: STATION_TIME_ZONE });
  const today = Date.parse(fmt.format(now));
  const then = Date.parse(fmt.format(new Date(now.getTime() + minutes * 60_000)));
  return Math.round((then - today) / 86_400_000);
}
