/**
 * Placeholder emblem: a microphone on a mustard square, after the board's small mark.
 * Replace with the official emblem (SVG) when the visual kit arrives.
 */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" fill="var(--accent)" />
      <rect x="15" y="7" width="10" height="17" rx="5" fill="var(--ink)" />
      <path d="M11 19a9 9 0 0 0 18 0" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
      <path d="M20 28v5M14 33h12" stroke="var(--ink)" strokeWidth="2.5" />
      <path d="M33 13v14" stroke="var(--secondary)" strokeWidth="2.5" />
      <path d="M7 13v14" stroke="var(--primary)" strokeWidth="2.5" />
    </svg>
  );
}

/** Emblem plus the "UBUNTU RADIO" wordmark, stacked in condensed capitals. */
export function Logo({ name, className = "" }: { name: string; className?: string }) {
  const [first, ...rest] = name.toUpperCase().split(" ");
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-lg leading-[0.9] font-bold uppercase">
        {first}
        {rest.length > 0 && (
          <>
            <br />
            {rest.join(" ")}
          </>
        )}
      </span>
    </span>
  );
}
