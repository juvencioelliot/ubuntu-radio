import Image from "next/image";
import Link from "next/link";
import { sponsors } from "@/data/sponsors";
import { getDictionary, getLocale } from "@/lib/i18n";

/**
 * Sponsor slot shown above the footer on every page. With no sponsors yet, it
 * invites businesses to become one. OWNER: Claude.
 */
export async function SponsorBanner() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const d = dict.donate;

  return (
    <aside aria-label={d.sponsorsLabel} className="mx-auto mt-16 w-full max-w-6xl px-4">
      {sponsors.length > 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">{d.sponsorsLabel}</p>
          <ul className="mt-3 flex flex-wrap items-center gap-6">
            {sponsors.map((s) => {
              const content = s.logo ? (
                <Image src={s.logo} alt={s.name} width={140} height={48} className="h-12 w-auto object-contain" />
              ) : (
                <span className="font-semibold">{s.name}</span>
              );
              return (
                <li key={s.name}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener sponsored" className="hover:opacity-80">
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                  {s.tagline && <p className="text-xs text-muted">{s.tagline[locale]}</p>}
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-border bg-surface p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{d.sponsorsLabel}</p>
            <p className="mt-1 font-semibold">{d.sponsorCtaTitle}</p>
            <p className="text-sm text-muted">{d.sponsorCtaBody}</p>
          </div>
          <Link
            href={`/${locale}/don#commanditaires`}
            className="shrink-0 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-surface-2"
          >
            {d.sponsorCtaLink}
          </Link>
        </div>
      )}
    </aside>
  );
}
