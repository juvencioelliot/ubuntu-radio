import { SectionHeading } from "@/components/ui";
import type { Metadata } from "next";
import { WeeklySchedule } from "@/components/schedule/weekly-schedule";
import { getDictionary, getLocale } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { schedule } = await getDictionary();
  return { title: schedule.title };
}

export default async function GrillePage() {
  const [locale, { schedule }] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <SectionHeading as="h1" title={schedule.title} />
      <p className="mt-2 mb-7 text-sm text-muted">{schedule.timeZone}</p>
      <WeeklySchedule labels={schedule} locale={locale} />
    </div>
  );
}
