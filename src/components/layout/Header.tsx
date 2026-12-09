import Link from "next/link";
import { Suspense } from "react";
import { getDictionary, getLocale } from "@/lib/i18n";
import { LogoMark } from "./Logo";
import { Nav, NavView, type NavLabels } from "./Nav";

export async function Header() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const labels: NavLabels = { ...dict.nav, switchLanguage: dict.common.switchLanguage };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2"
      >
        {dict.common.skipToContent}
      </a>
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href={`/${locale}`} className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-lg font-bold tracking-tight">{dict.common.stationName}</span>
        </Link>
        <Suspense fallback={<NavView locale={locale} labels={labels} pathname={null} />}>
          <Nav locale={locale} labels={labels} />
        </Suspense>
      </div>
    </header>
  );
}
