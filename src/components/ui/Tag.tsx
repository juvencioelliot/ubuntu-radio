import type { ReactNode } from "react";

export type TagVariant = "outline" | "live" | "ink";

const VARIANTS: Record<TagVariant, string> = {
  /** "Rotation 24/7", "Interactif". */
  outline: "border-border text-foreground",
  /** "En direct": red with a dot. */
  live: "border-live bg-live text-secondary-foreground",
  ink: "border-ink bg-ink text-ink-foreground",
};

/** Small label in condensed capitals, e.g. a slot's kind in the day's list. */
export function Tag({
  variant = "outline",
  children,
  className = "",
}: {
  variant?: TagVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-display text-xs font-semibold tracking-wider uppercase ${VARIANTS[variant]} ${className}`}
    >
      {variant === "live" && <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}
