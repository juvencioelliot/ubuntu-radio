"use client";

import Link from "next/link";
import { getShow } from "@/data/shows";
import type { Locale, SlotKind, Weekday } from "@/lib/types";
import { useOnAir } from "@/components/player/useOnAir";

export interface OnAirLabels {
  onAirTitle: string;
  autoDJTitle: string;
  autoDJBody: string;
  upNextTitle: string;
  today: string;
  tomorrow: string;
  loading: string;
  weekdays: Record<Weekday, string>;
  kinds: Record<SlotKind, string>;
}

/** "Right now / Coming up" card, computed in the browser in station time. */
export function OnAirCard({ locale, labels }: { locale: Locale; labels: OnAirLabels }) {
  const onAir = useOnAir();

  if (!onAir) {
    return (
      <div className="rounded-3xl border border-border bg-surface p-6 text-sm text-muted" aria-busy="true">
        {labels.loading}
      </div>
    );
  }

  const current = onAir.current;
  const show = current && getShow(current.showSlug);
  const next = onAir.next;
  const nextShow = next && getShow(next.showSlug);
  const nextDay =
    onAir.nextInDays === 0 ? labels.today : onAir.nextInDays === 1 ? labels.tomorrow : next && labels.weekdays[next.day];

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm" aria-live="polite">
      <div className="p-6">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
          {current?.kind === "live" && <span className="size-2 animate-pulse rounded-full bg-live" />}
          {labels.onAirTitle}
          {current && (
            <span className={current.kind === "live" ? "text-live" : "text-secondary"}>· {labels.kinds[current.kind]}</span>
          )}
        </p>
        {show && current ? (
          <>
            <Link href={`/${locale}/emissions/${show.slug}`} className="mt-2 block text-2xl font-bold hover:underline">
              {show.title}
            </Link>
            <p className="mt-1 text-sm text-muted">
              {current.start}–{current.end} · {show.tagline[locale]}
            </p>
          </>
        ) : (
          <>
            <p className="mt-2 text-2xl font-bold">{labels.autoDJTitle}</p>
            <p className="mt-1 text-sm text-muted">{labels.autoDJBody}</p>
          </>
        )}
      </div>
      {next && nextShow && (
        <div className="border-t border-border bg-surface-2 px-6 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">{labels.upNextTitle}</p>
          <Link href={`/${locale}/emissions/${nextShow.slug}`} className="mt-1 flex items-baseline justify-between gap-3 hover:underline">
            <span className="font-semibold">{nextShow.title}</span>
            <span className="shrink-0 text-sm text-muted">
              {nextDay} · {next.start}
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
