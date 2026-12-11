import { Button, EpisodeNumber, FAMILY_STYLE, SectionHeading, Tag } from "@/components/ui";
import { episodesForShow } from "@/data/episodes";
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
  const episodes = episodesForShow(show.slug);
  const slots = slotsForShow(show.slug).sort((a, b) =>
    WEEKDAYS.indexOf(a.day) - WEEKDAYS.indexOf(b.day) || a.start.localeCompare(b.start));
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Button href={`/${locale}/emissions`} size="sm" variant="outline">{dict.home.allShows}</Button>
      <div className="mt-6 border border-border bg-surface p-5">
        <div className="mb-6 flex items-start justify-between gap-3">
          <EpisodeNumber n={FAMILY_STYLE[show.family].number} family={show.family} />
          <Tag>{dict.home.formats[show.format]}</Tag>
        </div>
        <SectionHeading as="h1" title={show.title} />
        <p className="mt-3 text-muted">{show.tagline[locale]}</p>
      </div>
      <p className="mt-5 leading-relaxed">{show.description[locale]}</p>
      <SectionHeading className="mt-8" title={dict.shows.hosts} />
      <p className="mt-2">{show.hosts.join(", ") || dict.shows.unconfirmed}</p>
      <SectionHeading className="mt-8" title={dict.schedule.title} />
      <p className="my-2 text-sm text-muted">{dict.schedule.timeZone}</p>
      {slots.length ? (
        <ul className="divide-y divide-border-soft">
          {slots.map((slot) => (
            <li key={`${slot.day}-${slot.start}`} className="flex flex-wrap items-baseline gap-x-3 py-2">
              <span className="font-semibold">{dict.schedule.days[slot.day]}</span>
              <span className="font-display font-semibold tabular-nums">{slot.start}–{slot.end}</span>
              <Tag variant={slot.kind === "live" ? "live" : "outline"}>{dict.schedule.kinds[slot.kind]}</Tag>
            </li>
          ))}
        </ul>
      ) : <p className="text-muted">{dict.schedule.noShows}</p>}
      {episodes.length > 0 && (
        <section>
          <SectionHeading className="mt-8" title={dict.shows.episodes} />
          <ul className="divide-y divide-border-soft">
            {episodes.map((episode) => (
              <li key={episode.slug} className="flex flex-wrap items-baseline gap-3 py-3">
                <h3 className="text-xl">{episode.title[locale]}</h3>
                {episode.demo && <Tag>{dict.shows.demo}</Tag>}
              </li>
            ))}
          </ul>
        </section>
      )}
      {show.slug === "demandez-et-dediez" && (
        <Button href={`/${locale}/participer`} variant="outline" className="mt-6">
          {dict.home.requestsCta}
        </Button>
      )}
    </article>
  );
}
