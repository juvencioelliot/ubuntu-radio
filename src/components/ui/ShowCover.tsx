import Link from "next/link";
import type { ShowFamily } from "@/lib/types";
import { FAMILY_STYLE } from "./family";

/**
 * Show "cover" (pochette): family square with its number, a label, the title in large
 * condensed capitals, a subtitle and a footer line (usually the time slot).
 * The whole card is a link when given `href`.
 */
export function ShowCover({
  family,
  label,
  title,
  subtitle,
  footer,
  href,
  headingLevel = "h3",
  className = "",
}: {
  family: ShowFamily;
  /** Short category on the top right, e.g. "Entrevues", "Hit-parade". */
  label: string;
  title: string;
  subtitle?: string;
  footer?: string;
  href?: string;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const style = FAMILY_STYLE[family];
  const Heading = headingLevel;
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className={`inline-flex size-10 items-center justify-center font-display text-xl font-bold ${style.className}`} aria-hidden="true">
          {style.number}
        </span>
        <span className="font-display text-xs font-semibold tracking-wider text-muted uppercase">{label}</span>
      </div>
      <Heading className="mt-8 text-3xl">{title}</Heading>
      {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
      {footer && (
        <div className="mt-auto pt-6">
          <p className="border-t border-border pt-3 font-display text-sm font-semibold uppercase tabular-nums">{footer}</p>
        </div>
      )}
    </>
  );
  const cls = `flex min-h-64 flex-col border border-border bg-surface p-4 ${className}`;
  return href ? (
    <Link href={href} className={`${cls} transition-colors hover:bg-surface-2`}>
      {body}
    </Link>
  ) : (
    <article className={cls}>{body}</article>
  );
}
