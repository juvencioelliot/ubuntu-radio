/** Placeholder logo mark (no official identity yet): a sun-like disc with sound waves. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="var(--primary)" />
      <circle cx="20" cy="20" r="6" fill="var(--accent)" />
      <path
        d="M11 20a9 9 0 0 1 9-9M29 20a9 9 0 0 1-9 9M6.5 20A13.5 13.5 0 0 1 20 6.5M33.5 20A13.5 13.5 0 0 1 20 33.5"
        fill="none"
        stroke="var(--primary-foreground)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
