import type { ShowFamily } from "@/lib/types";
import { FAMILY_STYLE, familyForPosition } from "./family";

/**
 * Small coloured square with a number, as in the board's episode list.
 * Coloured by the show's family when given, otherwise by position (1 red, 2 mustard, 3 green).
 */
export function EpisodeNumber({
  n,
  family,
  className = "size-10 text-xl",
}: {
  n: number;
  family?: ShowFamily;
  className?: string;
}) {
  const style = FAMILY_STYLE[family ?? familyForPosition(n)];
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center font-display font-bold ${style.className} ${className}`}
      aria-hidden="true"
    >
      {n}
    </span>
  );
}
