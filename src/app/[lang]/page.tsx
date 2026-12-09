import { getDictionary } from "@/lib/i18n";

// Placeholder until the "Home page" task. Pages render inside <main> from the layout.
export default async function HomePage() {
  const dict = await getDictionary();
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-3xl font-semibold">{dict.home.title}</h1>
      <p className="text-muted">{dict.common.slogan}</p>
      <p className="text-sm text-muted">{dict.home.intro}</p>
    </div>
  );
}
