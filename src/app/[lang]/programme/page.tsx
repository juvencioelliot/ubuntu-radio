import type { Metadata } from "next";
import { WeeklySchedule } from "@/components/schedule/weekly-schedule";
import { getDictionary, getLocale } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { schedule } = await getDictionary();
  return { title: schedule.title };
}

export default async function ProgrammePage() {
  const [locale, { schedule }] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {schedule.title}
      </h1>
      <p className="mt-2 mb-7 text-sm text-muted">{schedule.timeZone}</p>
      <WeeklySchedule labels={schedule} locale={locale} />
    </div>
  );
}
