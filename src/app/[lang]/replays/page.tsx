import Link from "next/link";
import { EpisodePlayButton } from "@/components/player/EpisodePlayButton";
import { EpisodeNumber, Rule, SectionHeading, Tag } from "@/components/ui";
import { latestEpisodes } from "@/data/episodes";
import { getShow } from "@/data/shows";
import { getDictionary, getLocale } from "@/lib/i18n";

export async function generateMetadata() {
  const { replays } = await getDictionary();
  return { title: replays.title };
}

export default async function ReplaysPage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  // airedOn is a calendar date, so format it without a time-zone shift.
  const dates = new Intl.DateTimeFormat(`${locale}-CA`, { dateStyle: "long", timeZone: "UTC" });
  const minutes = new Intl.NumberFormat(`${locale}-CA`, { style: "unit", unit: "minute" });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <SectionHeading as="h1" title={dict.replays.title} />
      <ol>
        {latestEpisodes().map((episode, index) => {
          const show = getShow(episode.showSlug);
          const title = episode.title[locale];
          return (
            <li key={episode.slug}>
              {index > 0 && <Rule variant="soft" />}
              <article className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-2 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                <EpisodeNumber n={index + 1} family={show?.family} />
                <div>
                  <h2 className="text-2xl">{title}</h2>
                  <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted">
                    {show && <Link className="underline underline-offset-2" href={`/${locale}/emissions/${show.slug}`}>{show.title}</Link>}
                    <span className="tabular-nums">{minutes.format(episode.durationMinutes)}</span>
                    <time dateTime={episode.airedOn}>{dates.format(new Date(episode.airedOn))}</time>
                    {episode.demo && <Tag>{dict.replays.demo}</Tag>}
                  </p>
                </div>
                <div className="col-start-2 sm:col-start-3">
                  <EpisodePlayButton episode={episode} title={title}
                    labels={{ listen: dict.player.listenEpisode, comingSoon: dict.player.comingSoon }} />
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
