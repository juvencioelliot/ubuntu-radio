import { SectionHeading, ShowCover } from "@/components/ui";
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
      <SectionHeading as="h1" title={nav.shows} />
      <p className="mt-2 mb-7 text-sm text-muted">{schedule.timeZone}</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shows.map((show) => {
          const slots = slotsForShow(show.slug).sort((a, b) =>
            WEEKDAYS.indexOf(a.day) - WEEKDAYS.indexOf(b.day) || a.start.localeCompare(b.start));
          const kinds = [...new Set(slots.map((slot) => slot.kind))];
          return (
            <ShowCover
              key={show.slug}
              family={show.family}
              title={show.title}
              subtitle={show.tagline[locale]}
              label={home.formats[show.format]}
              headingLevel="h2"
              href={`/${locale}/emissions/${show.slug}`}
              footer={kinds.map((kind) =>
                `${schedule.kinds[kind]} · ${formatWhen(slots.filter((slot) => slot.kind === kind), home.weekdaysShort)}`
              ).join(" / ")}
            />
          );
        })}
      </div>
    </div>
  );
}
