import Link from "next/link";
import { notFound } from "next/navigation";
import { slotsForShow } from "@/data/schedule";
import { getShow, shows } from "@/data/shows";
import { getDictionary, getLocale } from "@/lib/i18n";
import { WEEKDAYS } from "@/lib/types";

// Show details render as a complete prerendered page for each catalogue entry.
export const instant = false;

export function generateStaticParams() {
  return shows.map(({ slug }) => ({ slug }));
}

type Props = PageProps<"/[lang]/emissions/[slug]">;

async function resolveShow({ params }: Props) {
  const { slug } = await params;
  return getShow(slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const [show, locale] = await Promise.all([resolveShow(props), getLocale()]);
  return { title: show.title, description: show.tagline[locale] };
}

export default async function ShowPage(props: Props) {
  const [show, locale, dict] = await Promise.all([resolveShow(props), getLocale(), getDictionary()]);
  const slots = slotsForShow(show.slug).sort((a, b) =>
    WEEKDAYS.indexOf(a.day) - WEEKDAYS.indexOf(b.day) || a.start.localeCompare(b.start));
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link href={`/${locale}/emissions`} className="text-sm underline">{dict.home.allShows}</Link>
      <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-muted">{dict.home.formats[show.format]}</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{show.title}</h1>
      <p className="mt-4 leading-relaxed">{show.description[locale]}</p>
      <h2 className="mt-8 text-xl font-semibold">{dict.shows.hosts}</h2>
      <p className="mt-1">{show.hosts.join(", ") || dict.shows.unconfirmed}</p>
      <h2 className="mt-8 text-xl font-semibold">{dict.schedule.title}</h2>
      <p className="my-2 text-sm text-muted">{dict.schedule.timeZone}</p>
      {slots.length ? (
        <ul className="divide-y divide-border">
          {slots.map((slot) => (
            <li key={`${slot.day}-${slot.start}`} className="flex flex-wrap items-baseline gap-x-3 py-2">
              <span className="font-semibold">{dict.schedule.days[slot.day]}</span>
              <span className="tabular-nums">{slot.start}–{slot.end}</span>
              <span className="text-sm text-muted">{dict.schedule.kinds[slot.kind]}</span>
            </li>
          ))}
        </ul>
      ) : <p className="text-muted">{dict.schedule.noShows}</p>}
      {show.slug === "demandez-et-dediez" && (
        <Link href={`/${locale}/participer`} className="mt-6 inline-block font-semibold underline">
          {dict.home.requestsCta}
        </Link>
      )}
    </article>
  );
}
