import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type ButtonVariant = "primary" | "ink" | "outline" | "on-ink";
export type ButtonSize = "sm" | "md";

const VARIANTS: Record<ButtonVariant, string> = {
  /** Green: the main action of a section ("Lancer le direct"). */
  primary: "bg-primary text-primary-foreground border-primary hover:bg-primary/90",
  /** Black block. */
  ink: "bg-ink text-ink-foreground border-ink hover:bg-ink/85",
  /** Ink outline on paper ("Écouter", "Envoyer la dédicace"). */
  outline: "bg-transparent text-foreground border-border hover:bg-foreground/5",
  /** Outline for use on black blocks. */
  "on-ink":
    "bg-transparent text-ink-foreground border-ink-foreground hover:bg-ink-foreground/10 focus-visible:outline-ink-foreground",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-base",
};

export function buttonClass({
  variant = "primary",
  size = "md",
  className = "",
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return `inline-flex items-center justify-center gap-2 border font-display font-semibold uppercase tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; children: ReactNode };

/** Square button. Renders a link when given `href`, a <button> otherwise. */
export function Button(
  props:
    | (Common & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "children">)
    | (Common & { href?: undefined } & Omit<ComponentProps<"button">, "children">),
) {
  const { variant, size, icon, children, className, ...rest } = props;
  const cls = buttonClass({ variant, size, className });
  const content = (
    <>
      {icon}
      {children}
    </>
  );
  if (rest.href !== undefined) {
    return (
      <Link {...(rest as ComponentProps<typeof Link>)} className={cls}>
        {content}
      </Link>
    );
  }
  const buttonProps = rest as ComponentProps<"button">;
  return (
    <button type="button" {...buttonProps} className={cls}>
      {content}
    </button>
  );
}
