import Link from "next/link";
import { slotsForShow } from "@/data/schedule";
import { WEEKDAYS, type Locale, type ScheduleSlot, type Show, type ShowFormat, type Weekday } from "@/lib/types";

/** Accent per show format, from the design tokens. */
const FORMAT_ACCENT: Record<ShowFormat, string> = {
  interactive: "bg-primary",
  "hit-parade": "bg-accent",
  interviews: "bg-secondary",
  music: "bg-primary",
  magazine: "bg-secondary",
  spiritual: "bg-accent",
};

/**
 * "Lun–Sam · 10:00" when slots share a start time on 3+ consecutive days,
 * otherwise each slot listed ("Mer · 15:00, Sam · 19:00").
 */
export function formatWhen(slots: ScheduleSlot[], weekdaysShort: Record<Weekday, string>): string {
  const idx = slots.map((s) => WEEKDAYS.indexOf(s.day));
  const sameStart = slots.every((s) => s.start === slots[0]?.start);
  const consecutive = idx.every((d, i) => i === 0 || d === idx[i - 1] + 1);
  if (slots.length >= 3 && sameStart && consecutive) {
    return `${weekdaysShort[slots[0].day]}–${weekdaysShort[slots[slots.length - 1].day]} · ${slots[0].start}`;
  }
  return slots.map((s) => `${weekdaysShort[s.day]} · ${s.start}`).join(", ");
}

/** Compact show card for the home page. */
export function ShowCard({
  show,
  locale,
  formatLabel,
  weekdaysShort,
}: {
  show: Show;
  locale: Locale;
  formatLabel: string;
  weekdaysShort: Record<Weekday, string>;
}) {
  const slots = slotsForShow(show.slug)
    .filter((s) => s.kind !== "replay")
    .sort((a, b) => WEEKDAYS.indexOf(a.day) - WEEKDAYS.indexOf(b.day));
  const when = formatWhen(slots, weekdaysShort);

  return (
    <Link
      href={`/${locale}/emissions/${show.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-md"
    >
      <div className={`h-2 ${FORMAT_ACCENT[show.format]}`} />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{formatLabel}</p>
        <h3 className="text-lg font-bold leading-snug group-hover:underline">{show.title}</h3>
        <p className="flex-1 text-sm text-muted">{show.tagline[locale]}</p>
        {when && <p className="text-sm font-medium text-secondary">{when}</p>}
      </div>
    </Link>
  );
}
