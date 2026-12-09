"use client";

import { usePlayer } from "./PlayerProvider";

/** Round play/pause button wired to the shared player. Usable anywhere inside <PlayerProvider>. */
export function PlayButton({
  playLabel,
  pauseLabel,
  size = "md",
  showLabel = false,
  className = "",
}: {
  playLabel: string;
  pauseLabel: string;
  size?: "md" | "lg";
  /** Show the label as visible text inside the button (it switches with playback). */
  showLabel?: boolean;
  className?: string;
}) {
  const { status, toggle } = usePlayer();
  const active = status === "playing" || status === "loading";
  const dims = size === "lg" ? "size-16" : "size-12";
  const icon = size === "lg" ? "size-7" : "size-5";

  const label = active ? pauseLabel : playLabel;
  const iconEl =
    status === "loading" ? (
        <span className={`${icon} animate-spin rounded-full border-2 border-current border-t-transparent`} />
      ) : status === "playing" ? (
        <svg viewBox="0 0 24 24" className={icon} aria-hidden="true"><path fill="currentColor" d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" className={`${icon} translate-x-0.5`} aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l12-7.5z" /></svg>
      );

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={toggle}
        className={`group inline-flex items-center gap-3 rounded-full pr-5 font-semibold hover:bg-surface-2 ${className}`}
      >
        <span className={`grid ${dims} shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow group-hover:opacity-90`}>
          {iconEl}
        </span>
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      className={`grid ${dims} shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow hover:opacity-90 ${className}`}
    >
      {iconEl}
    </button>
  );
}
