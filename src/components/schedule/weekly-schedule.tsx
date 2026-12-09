"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useOnAir } from "@/components/player/useOnAir";
import { schedule } from "@/data/schedule";
import { getShow } from "@/data/shows";
import type { Dictionary } from "@/lib/i18n";
import { WEEKDAYS, type Locale, type SlotKind, type Time } from "@/lib/types";

const kindStyles: Record<SlotKind, string> = {
  live: "bg-live/15",
  replay: "bg-surface-2",
  prerecorded: "bg-secondary/15",
};

const hourOf = (time: Time) => Number(time.split(":")[0]);

const firstHour = Math.min(...schedule.map(({ start }) => hourOf(start)));
const lastHour = Math.max(
  ...schedule.map(({ end }) => {
    if (end === "00:00") return 23;
    return hourOf(end) - (end.endsWith(":00") ? 1 : 0);
  }),
);
const hours = Array.from(
  { length: lastHour - firstHour + 1 },
  (_, index) => firstHour + index,
);

const gridStyle = { "--schedule-rows": hours.length + 1 } as CSSProperties;

export function WeeklySchedule({
  labels,
  locale,
}: {
  labels: Dictionary["schedule"];
  locale: Locale;
}) {
  const current = useOnAir()?.current;
  return (
    <div
      className="grid gap-6 lg:grid-cols-[auto_repeat(7,minmax(0,1fr))] lg:gap-x-2 lg:gap-y-0"
      style={gridStyle}
    >
      <div
        aria-hidden="true"
        className="hidden lg:row-span-(--schedule-rows) lg:grid lg:grid-rows-subgrid"
      >
        <div />
        {hours.map((hour) => (
          <div key={hour} className="border-t border-border pr-2 pt-2 text-xs tabular-nums">
            {String(hour).padStart(2, "0")}:00
          </div>
        ))}
      </div>
      {WEEKDAYS.map((day) => {
        const slots = schedule
          .filter((slot) => slot.day === day)
          .sort((a, b) => a.start.localeCompare(b.start));

        return (
          <section
            key={day}
            aria-labelledby={`schedule-${day}`}
            className="lg:row-span-(--schedule-rows) lg:grid lg:grid-rows-subgrid"
          >
            <h2 id={`schedule-${day}`} className="mb-2 text-lg font-semibold lg:text-sm">
              {labels.days[day]}
            </h2>
            {hours.map((hour) => {
              const startingSlots = slots.filter(({ start }) => hourOf(start) === hour);

              return (
                <div
                  key={hour}
                  className="grid gap-2 pb-2 empty:hidden lg:min-h-8 lg:border-t lg:border-border lg:pt-1 lg:pb-1 lg:empty:block"
                >
                  {hour === firstHour && slots.length === 0 && (
                    <p className="text-sm text-muted">{labels.noShows}</p>
                  )}
                  {startingSlots.map((slot) => (
                    <article
                      key={`${slot.start}-${slot.showSlug}`}
                      aria-current={slot === current ? "time" : undefined}
                      className={`aria-[current=time]:ring-2 aria-[current=time]:ring-primary rounded-md px-3 py-2 lg:px-2 ${kindStyles[slot.kind]}`}
                    >
                      <h3 className="text-sm font-semibold wrap-break-word">
                        <Link
                          href={`/${locale}/emissions/${slot.showSlug}`}
                          className="underline decoration-from-font underline-offset-2"
                        >
                          {getShow(slot.showSlug)?.title ?? slot.showSlug}
                        </Link>
                      </h3>
                      <p className="text-xs tabular-nums">
                        <time dateTime={slot.start}>{slot.start}</time>
                        {"–"}
                        <time dateTime={slot.end}>{slot.end}</time>
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs">
                        {slot.kind === "live" && (
                          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-live" />
                        )}
                        {labels.kinds[slot.kind]}
                        {slot === current && <strong>{labels.onAir}</strong>}
                      </p>
                    </article>
                  ))}
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}
