import Link from "next/link";
import { getDictionary, getLocale } from "@/lib/i18n";

export default async function NotFound() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return (
    <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="text-5xl font-bold text-primary">404</p>
      <h1 className="text-2xl font-semibold">{dict.common.notFoundTitle}</h1>
      <p className="text-muted">{dict.common.notFoundBody}</p>
      <Link href={`/${locale}`} className="rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground hover:opacity-90">
        {dict.common.backHome}
      </Link>
    </div>
  );
}
