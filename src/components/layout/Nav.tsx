"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/lib/types";

export interface NavLabels {
  home: string;
  schedule: string;
  shows: string;
  requests: string;
  donate: string;
  menu: string;
  closeMenu: string;
  mainNav: string;
  languageLabel: string;
  switchLanguage: string;
}

interface NavProps {
  locale: Locale;
  labels: NavLabels;
}

/** Nav with active-link highlighting. Must be wrapped in <Suspense> (reads the pathname). */
export function Nav(props: NavProps) {
  return <NavView {...props} pathname={usePathname()} />;
}

/** Same nav without the pathname: used as the Suspense fallback. */
export function NavView({ locale, labels, pathname }: NavProps & { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const base = `/${locale}`;
  const links = [
    { href: base, label: labels.home },
    { href: `${base}/programme`, label: labels.schedule },
    { href: `${base}/emissions`, label: labels.shows },
    { href: `${base}/dedicaces`, label: labels.requests },
  ];
  const isActive = (href: string) =>
    pathname !== null && (href === base ? pathname === base : pathname.startsWith(href));

  const otherLocale: Locale = locale === "fr" ? "en" : "fr";
  const switchHref = pathname
    ? pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${otherLocale}`)
    : `/${otherLocale}`;

  const linkClass = (href: string) =>
    `rounded-full px-3 py-2 text-sm font-medium transition-colors ${
      isActive(href) ? "bg-surface-2 text-foreground" : "text-muted hover:text-foreground"
    }`;

  const extras = (
    <>
      <Link
        href={switchHref}
        hrefLang={otherLocale}
        lang={otherLocale}
        aria-label={labels.languageLabel}
        className="rounded-full border border-border px-3 py-2 text-sm font-medium hover:bg-surface-2"
        onClick={() => setOpen(false)}
      >
        {labels.switchLanguage}
      </Link>
      <Link
        href={`${base}/don`}
        className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
        onClick={() => setOpen(false)}
      >
        {labels.donate}
      </Link>
    </>
  );

  return (
    <>
      {/* Desktop */}
      <nav aria-label={labels.mainNav} className="hidden items-center gap-1 md:flex">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={linkClass(l.href)} aria-current={isActive(l.href) ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
        <div className="ml-3 flex items-center gap-2">{extras}</div>
      </nav>

      {/* Mobile */}
      <button
        type="button"
        className="rounded-full border border-border px-4 py-2 text-sm font-medium md:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? labels.closeMenu : labels.menu}
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label={labels.mainNav}
          className="absolute inset-x-0 top-full z-40 flex flex-col gap-1 border-b border-border bg-surface p-4 shadow-lg md:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${linkClass(l.href)} text-base`}
              aria-current={isActive(l.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-2 flex items-center gap-2">{extras}</div>
        </nav>
      )}
    </>
  );
}
