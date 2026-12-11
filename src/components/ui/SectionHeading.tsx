import Link from "next/link";

/**
 * Section title in large condensed capitals, with an optional link on the right
 * ("Semaine complète", "Tous les replays") and an ink rule underneath.
 */
export function SectionHeading({
  title,
  id,
  as: Tag = "h2",
  action,
  className = "",
}: {
  title: string;
  /** Put the id on the heading so the section can use aria-labelledby. */
  id?: string;
  as?: "h1" | "h2" | "h3";
  action?: { href: string; label: string };
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-border pb-3 ${className}`}>
      <Tag id={id} className={Tag === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}>
        {title}
      </Tag>
      {action && (
        <Link href={action.href} className="text-sm font-semibold text-primary underline underline-offset-4">
          {action.label}
        </Link>
      )}
    </div>
  );
}
