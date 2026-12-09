"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getShow } from "@/data/shows";
import { STREAM_URL } from "@/lib/config";
import { getCurrentSlot, getNextSlot } from "@/lib/schedule";
import type { Locale, ScheduleSlot, SlotKind } from "@/lib/types";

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

type Status = "idle" | "loading" | "playing" | "error";

const REFRESH_MS = 30_000;

/** What is on air, recomputed every 30 s. Undefined until mounted (avoids a server/client mismatch). */
function useOnAir() {
  const [state, setState] = useState<{ current?: ScheduleSlot; next?: ScheduleSlot }>();
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setState({ current: getCurrentSlot(now), next: getNextSlot(now)?.slot });
    };
    update();
    const id = setInterval(update, REFRESH_MS);
    return () => clearInterval(id);
  }, []);
  return state;
}

/**
 * Persistent player bar. Lives in the root layout, so it keeps playing while
 * visitors move between pages (switching language reloads the layout and stops it).
 * OWNER: Claude.
 */
export function Player({ locale, labels }: { locale: Locale; labels: PlayerLabels }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const onAir = useOnAir();

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  // Each play attempt gets an id; only the latest one may update the status.
  const attemptRef = useRef(0);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    const attempt = ++attemptRef.current;
    if (status === "playing" || status === "loading") {
      audio.pause();
      setStatus("idle");
      return;
    }
    setStatus("loading");
    // Reload so a live stream resumes at the live edge, not where it was paused.
    audio.src = STREAM_URL;
    try {
      await audio.play();
    } catch (err) {
      // Pausing while connecting rejects play() with AbortError: that's a cancel, not a failure.
      if (attempt !== attemptRef.current || (err instanceof DOMException && err.name === "AbortError")) return;
      setStatus("error");
    }
  };

  const current = onAir?.current;
  const show = current ? getShow(current.showSlug) : undefined;
  const nextShow = onAir?.next ? getShow(onAir.next.showSlug) : undefined;
  const kindLabel: Record<SlotKind, string> = {
    live: labels.live,
    replay: labels.replay,
    prerecorded: labels.prerecorded,
  };
  const playing = status === "playing";

  return (
    <section
      aria-label={labels.region}
      className="fixed inset-x-0 bottom-0 z-50 h-[var(--player-height)] border-t border-border bg-surface/95 backdrop-blur"
    >
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => setStatus("playing")}
        onWaiting={() => setStatus((s) => (s === "playing" ? "loading" : s))}
        onError={() => setStatus((s) => (s === "idle" ? s : "error"))}
        // Paused or finished by the browser/OS (media keys, end of a demo file): resync.
        onPause={() => setStatus((s) => (s === "playing" ? "idle" : s))}
        onEnded={() => setStatus("idle")}
      />
      <div className="mx-auto flex h-full max-w-6xl items-center gap-3 px-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing || status === "loading" ? labels.pause : labels.play}
          className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow hover:opacity-90"
        >
          {status === "loading" ? (
            <span className="size-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
          ) : playing ? (
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true"><path fill="currentColor" d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-5 translate-x-0.5" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l12-7.5z" /></svg>
          )}
        </button>

        <div className="min-w-0 flex-1" aria-live="polite">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
            {current ? (
              <span className={current.kind === "live" ? "flex items-center gap-1.5 text-live" : "text-secondary"}>
                {current.kind === "live" && <span className="size-2 animate-pulse rounded-full bg-live" />}
                {kindLabel[current.kind]}
              </span>
            ) : (
              <span className="text-secondary">{labels.stationName}</span>
            )}
            {status === "error" && <span className="truncate normal-case text-live">· {labels.unavailable}</span>}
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
