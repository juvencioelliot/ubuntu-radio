"use client";

import Link from "next/link";
import { useOnAir } from "@/components/player/useOnAir";
import { Rule, SectionHeading, Tag } from "@/components/ui";
import { schedule } from "@/data/schedule";
import { getShow } from "@/data/shows";
import type { Dictionary } from "@/lib/i18n";
import { WEEKDAYS, type Locale } from "@/lib/types";

export function WeeklySchedule({ labels, locale }: {
  labels: Dictionary["schedule"];
  locale: Locale;
}) {
  const current = useOnAir()?.current;
  return (
    <div className="space-y-10">
      {WEEKDAYS.map((day) => {
        const slots = schedule.filter((slot) => slot.day === day)
          .sort((a, b) => a.start.localeCompare(b.start));
        return (
          <section key={day} aria-labelledby={`schedule-${day}`}>
            <SectionHeading id={`schedule-${day}`} title={labels.days[day]} />
            {slots.length === 0 && <p className="py-4 text-muted">{labels.noShows}</p>}
            <ul>
              {slots.map((slot, index) => (
                <li key={`${slot.start}-${slot.showSlug}`}>
                  {index > 0 && <Rule variant="soft" />}
                  <article aria-current={slot === current ? "time" : undefined}
                    className="grid items-center gap-2 px-3 py-4 aria-[current=time]:border-l-4 aria-[current=time]:border-ink aria-[current=time]:bg-surface-2 sm:grid-cols-[8rem_1fr_auto]">
                    <p className="font-display text-xl font-semibold tabular-nums">
                      <time dateTime={slot.start}>{slot.start}</time>–<time dateTime={slot.end}>{slot.end}</time>
                    </p>
                    <div>
                      <h3 className="text-2xl">
                        <Link href={`/${locale}/emissions/${slot.showSlug}`} className="hover:underline">
                          {getShow(slot.showSlug)?.title ?? slot.showSlug}
                        </Link>
                      </h3>
                      {slot === current && <strong className="text-sm">{labels.onAir}</strong>}
                    </div>
                    <Tag className="justify-self-start" variant={slot.kind === "live" ? "live" : "outline"}>
                      {labels.kinds[slot.kind]}
                    </Tag>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
