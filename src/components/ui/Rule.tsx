/** Horizontal rule: a 1 px ink line, or the red / mustard / green band of the board. */
export function Rule({
  variant = "ink",
  className = "",
}: {
  variant?: "ink" | "soft" | "tricolour";
  className?: string;
}) {
  if (variant === "tricolour") {
    return (
      <div className={`flex h-1 w-full ${className}`} aria-hidden="true">
        <span className="flex-1 bg-secondary" />
        <span className="flex-1 bg-accent" />
        <span className="flex-1 bg-primary" />
      </div>
    );
  }
  return (
    <hr className={`border-0 border-t ${variant === "soft" ? "border-border-soft" : "border-border"} ${className}`} />
  );
}
