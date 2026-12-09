import Link from "next/link";
import { slotsForShow } from "@/data/schedule";
import { WEEKDAYS } from "@/lib/types";
import { formatWhen } from "@/components/home/ShowCard";
import { shows } from "@/data/shows";
import { getDictionary, getLocale } from "@/lib/i18n";

export async function generateMetadata() {
  const { nav } = await getDictionary();
  return { title: nav.shows };
}

export default async function ShowsPage() {
  const [locale, { home, nav, schedule }] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{nav.shows}</h1>
      <p className="mt-2 mb-7 text-sm text-muted">{schedule.timeZone}</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shows.map((show) => {
          const slots = slotsForShow(show.slug).sort((a, b) =>
            WEEKDAYS.indexOf(a.day) - WEEKDAYS.indexOf(b.day) || a.start.localeCompare(b.start));
          const kinds = [...new Set(slots.map((slot) => slot.kind))];
          return (
            <article key={show.slug} className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">{home.formats[show.format]}</p>
              <h2 className="mt-2 text-xl font-bold">
                <Link href={`/${locale}/emissions/${show.slug}`} className="underline underline-offset-2">
                  {show.title}
                </Link>
              </h2>
              <p className="my-3 text-muted">{show.tagline[locale]}</p>
              <ul className="space-y-1 text-sm">
                {kinds.map((kind) => (
                  <li key={kind}>
                    {schedule.kinds[kind]} · {formatWhen(slots.filter((slot) => slot.kind === kind), home.weekdaysShort)}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
