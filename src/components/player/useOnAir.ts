"use client";

import { useEffect, useState } from "react";
import { getCurrentSlot, getNextSlot } from "@/lib/schedule";
import type { ScheduleSlot } from "@/lib/types";

const REFRESH_MS = 30_000;

export interface OnAir {
  current?: ScheduleSlot;
  next?: ScheduleSlot;
  /** Station calendar days to the next slot: 0 = today, 1 = tomorrow… */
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
      setState({ current: getCurrentSlot(now), next: next?.slot, nextInDays: next?.inDays });
    };
    update();
    const id = setInterval(update, REFRESH_MS);
    return () => clearInterval(id);
  }, []);
  return state;
}
