import type { Metadata } from "next";
import { DonationForm } from "@/components/donate/DonationForm";
import { getDictionary, getLocale } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { donate } = await getDictionary();
  return { title: donate.title, description: donate.intro };
}

/** Donate page (demo: no payment is taken). OWNER: Claude. */
export default async function DonatePage() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const d = dict.donate;

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 md:grid-cols-[1.1fr_1fr] md:py-14">
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl">{d.title}</h1>
          <p className="mt-3 max-w-prose text-muted">{d.intro}</p>
        </div>

        <section>
          <h2 className="text-xl font-bold">{d.usesTitle}</h2>
          <ul className="mt-3 space-y-3">
            {d.uses.map((u) => (
              <li key={u.amount} className="flex items-start gap-4 rounded-2xl bg-surface-2 p-4">
                <span className="w-16 shrink-0 text-lg font-bold text-primary">{u.amount}</span>
                <span className="text-sm">{u.body}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="commanditaires" className="scroll-mt-24">
          <h2 className="text-xl font-bold">{d.otherWaysTitle}</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3 md:grid-cols-1 xl:grid-cols-3">
            {d.otherWays.map((w) => (
              <li key={w.title} className="rounded-2xl border border-border p-4">
                <p className="font-semibold">{w.title}</p>
                <p className="mt-1 text-sm text-muted">{w.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">{d.contact}</p>
        </section>
      </div>

      <div className="md:sticky md:top-24 md:self-start">
        <DonationForm locale={locale} labels={d} />
      </div>
    </div>
  );
}
