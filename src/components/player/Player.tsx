"use client";

import Link from "next/link";
import { getShow } from "@/data/shows";
import type { Locale, SlotKind } from "@/lib/types";
import { PlayButton } from "./PlayButton";
import { usePlayer } from "./PlayerProvider";
import { useOnAir } from "./useOnAir";

export interface PlayerLabels {
  play: string;
  pause: string;
  mute: string;
  unmute: string;
  volume: string;
  live: string;
  replay: string;
  prerecorded: string;
  autoDJ: string;
  upNext: string;
  loading: string;
  unavailable: string;
  region: string;
  stationName: string;
  slogan: string;
}

/**
 * Fixed player bar. The audio itself lives in <PlayerProvider> (root layout),
 * so it keeps playing while visitors move between pages.
 * OWNER: Claude.
 */
export function Player({ locale, labels }: { locale: Locale; labels: PlayerLabels }) {
  const { status, volume, muted, setVolume, setMuted } = usePlayer();
  const onAir = useOnAir();

  const current = onAir?.current;
  const show = current ? getShow(current.showSlug) : undefined;
  const nextShow = onAir?.next ? getShow(onAir.next.showSlug) : undefined;
  const kindLabel: Record<SlotKind, string> = {
    live: labels.live,
    replay: labels.replay,
    prerecorded: labels.prerecorded,
  };

  return (
    <section
      aria-label={labels.region}
      className="fixed inset-x-0 bottom-0 z-50 h-[var(--player-height)] border-t border-border bg-surface/95 backdrop-blur"
    >
      <div className="mx-auto flex h-full max-w-6xl items-center gap-3 px-4">
        <PlayButton playLabel={labels.play} pauseLabel={labels.pause} />

        <div className="min-w-0 flex-1" aria-live="polite">
          <div className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-wide">
            {/* On error the message replaces the label, so it fits a 375px screen. */}
            {status === "error" ? (
              <span className="truncate normal-case text-live">{labels.unavailable}</span>
            ) : current ? (
              <span className={current.kind === "live" ? "flex items-center gap-1.5 text-live" : "text-secondary"}>
                {current.kind === "live" && <span className="size-2 animate-pulse rounded-full bg-live" />}
                {kindLabel[current.kind]}
              </span>
            ) : (
              <span className="text-secondary">{labels.stationName}</span>
            )}
            {status === "loading" && <span className="normal-case text-muted">· {labels.loading}</span>}
          </div>
          {show ? (
            <Link href={`/${locale}/emissions/${show.slug}`} className="block truncate font-semibold hover:underline">
              {show.title}
            </Link>
          ) : (
            <p className="truncate font-semibold">{labels.autoDJ}</p>
          )}
          <p className="hidden truncate text-xs text-muted sm:block">
            {nextShow && onAir?.next
              ? `${labels.upNext} ${nextShow.title} · ${onAir.next.start}`
              : labels.slogan}
          </p>
        </div>

        {/* Mute stays available on small screens; the slider needs more room. */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? labels.unmute : labels.mute}
            aria-pressed={muted}
            className="grid size-9 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-foreground"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              <path fill="currentColor" d="M4 9v6h4l5 4V5L8 9z" />
              {muted || volume === 0 ? (
                <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M16 9l5 6M21 9l-5 6" />
              ) : (
                <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
              )}
            </svg>
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => {
              setVolume(Number(e.target.value));
              setMuted(false);
            }}
            aria-label={labels.volume}
            className="hidden w-24 accent-[var(--primary)] sm:block"
          />
        </div>
      </div>
    </section>
  );
}
