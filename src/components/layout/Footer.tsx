import { getDictionary } from "@/lib/i18n";
import { LogoMark } from "./Logo";

// Placeholders until the social accounts exist (see PLAN.md, Phase 0).
const SOCIAL = ["Facebook", "Instagram", "TikTok", "YouTube", "WhatsApp"];

export async function Footer() {
  const dict = await getDictionary();
  return (
    <footer className="mt-16 border-t border-border bg-surface-2">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <LogoMark className="size-8" />
            <span className="font-bold">{dict.common.stationName}</span>
          </div>
          <p className="text-sm text-muted">{dict.common.slogan}</p>
          <p className="text-sm font-semibold text-primary">{dict.common.motto}</p>
        </div>
        <div className="space-y-3 md:text-right">
          <p className="text-sm font-semibold">{dict.common.followUs}</p>
          <ul className="flex flex-wrap gap-2 md:justify-end">
            {SOCIAL.map((name) => (
              <li key={name}>
                <span className="inline-block rounded-full border border-border px-3 py-1 text-xs text-muted">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-border px-4 py-4 text-center text-xs text-muted">
        © {dict.common.stationName} · {dict.common.rights} · {dict.common.demoNotice}
      </p>
    </footer>
  );
}
