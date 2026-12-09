import { getDictionary } from "@/lib/i18n";

export default async function HomePage() {
  const dict = await getDictionary();
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-3xl font-semibold">{dict.home.title}</h1>
      <p className="opacity-80">{dict.common.slogan}</p>
      <p className="text-sm opacity-60">{dict.home.intro}</p>
    </main>
  );
}
