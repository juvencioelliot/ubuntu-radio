import Link from "next/link";
import { OnAirCard } from "@/components/home/OnAirCard";
import { ShowCard } from "@/components/home/ShowCard";
import { PlayButton } from "@/components/player/PlayButton";
import { shows } from "@/data/shows";
import { getDictionary, getLocale } from "@/lib/i18n";

/** Home page. OWNER: Claude. */
export default async function HomePage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const home = dict.home;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-accent/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 size-[26rem] rounded-full bg-primary/15 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr] md:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-secondary">{home.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
              {dict.common.slogan}
            </h1>
            <p className="mt-3 text-lg font-semibold text-primary">{dict.common.motto}</p>
            <p className="mt-4 max-w-xl text-muted">{home.heroBody}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <PlayButton size="lg" playLabel={home.listenLive} pauseLabel={home.pause} />
                <span className="font-semibold">{home.listenLive}</span>
              </div>
              <Link
                href={`/${locale}/programme`}
                className="rounded-full border border-border px-5 py-2.5 font-medium hover:bg-surface-2"
              >
                {home.seeSchedule}
              </Link>
            </div>
          </div>
          <OnAirCard
            locale={locale}
            labels={{
              ...home,
              kinds: { live: dict.player.live, replay: dict.player.replay, prerecorded: dict.player.prerecorded },
            }}
          />
        </div>
      </section>

      {/* Éduquer – Informer – Divertir */}
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-3">
        {home.pillars.map((p, i) => (
          <div key={p.title} className="rounded-2xl bg-surface-2 p-6">
            <p
              className={`text-xl font-bold ${["text-primary", "text-secondary", "text-accent"][i % 3]}`}
            >
              {p.title}
            </p>
            <p className="mt-2 text-sm text-muted">{p.body}</p>
          </div>
        ))}
      </section>

      {/* Shows */}
      <section className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">{home.showsTitle}</h2>
            <p className="mt-1 text-muted">{home.showsBody}</p>
          </div>
          <Link href={`/${locale}/emissions`} className="font-semibold text-primary hover:underline">
            {home.allShows} →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shows.map((show) => (
            <ShowCard
              key={show.slug}
              show={show}
              locale={locale}
              formatLabel={home.formats[show.format]}
              weekdaysShort={home.weekdaysShort}
            />
          ))}
        </div>
      </section>

      {/* Dedications + donate */}
      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-12 md:grid-cols-2">
        <div className="flex flex-col items-start gap-3 rounded-3xl bg-secondary p-8 text-secondary-foreground">
          <h2 className="text-2xl font-bold">{home.requestsTitle}</h2>
          <p className="opacity-90">{home.requestsBody}</p>
          <Link
            href={`/${locale}/dedicaces`}
            className="mt-2 rounded-full bg-background px-5 py-2.5 font-semibold text-foreground hover:opacity-90"
          >
            {home.requestsCta}
          </Link>
        </div>
        <div className="flex flex-col items-start gap-3 rounded-3xl bg-accent p-8 text-accent-foreground">
          <h2 className="text-2xl font-bold">{home.donateTitle}</h2>
          <p className="opacity-90">{home.donateBody}</p>
          <Link
            href={`/${locale}/don`}
            className="mt-2 rounded-full bg-foreground px-5 py-2.5 font-semibold text-background hover:opacity-90"
          >
            {home.donateCta}
          </Link>
        </div>
      </section>
    </>
  );
}
