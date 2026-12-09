import Link from "next/link";
import { slotsForShow } from "@/data/schedule";
import type { Locale, Show, ShowFormat, Weekday } from "@/lib/types";

/** Accent per show format, from the design tokens. */
const FORMAT_ACCENT: Record<ShowFormat, string> = {
  interactive: "bg-primary",
  "hit-parade": "bg-accent",
  interviews: "bg-secondary",
  music: "bg-primary",
  magazine: "bg-secondary",
  spiritual: "bg-accent",
};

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
  const slots = slotsForShow(show.slug).filter((s) => s.kind !== "replay");
  const when =
    slots.length === 6
      ? `${weekdaysShort.mon}–${weekdaysShort.sat} · ${slots[0].start}`
      : slots.map((s) => `${weekdaysShort[s.day]} · ${s.start}`).join(", ");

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
