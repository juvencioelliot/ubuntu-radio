"use client";

import { usePlayer } from "./PlayerProvider";

/** Round play/pause button wired to the shared player. Usable anywhere inside <PlayerProvider>. */
export function PlayButton({
  playLabel,
  pauseLabel,
  size = "md",
  className = "",
}: {
  playLabel: string;
  pauseLabel: string;
  size?: "md" | "lg";
  className?: string;
}) {
  const { status, toggle } = usePlayer();
  const active = status === "playing" || status === "loading";
  const dims = size === "lg" ? "size-16" : "size-12";
  const icon = size === "lg" ? "size-7" : "size-5";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={active ? pauseLabel : playLabel}
      className={`grid ${dims} shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow hover:opacity-90 ${className}`}
    >
      {status === "loading" ? (
        <span className={`${icon} animate-spin rounded-full border-2 border-current border-t-transparent`} />
      ) : status === "playing" ? (
        <svg viewBox="0 0 24 24" className={icon} aria-hidden="true"><path fill="currentColor" d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" className={`${icon} translate-x-0.5`} aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l12-7.5z" /></svg>
      )}
    </button>
  );
}
