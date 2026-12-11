import { DedicationSection, SponsorshipSection } from "@/components/participate/ParticipationSections";
import { SectionHeading } from "@/components/ui";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata() {
  const { participate } = await getDictionary();
  return { title: participate.title };
}

export default async function ParticipatePage() {
  const { participate } = await getDictionary();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <SectionHeading as="h1" title={participate.title} />
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
        <DedicationSection />
        <SponsorshipSection />
      </div>
    </div>
  );
}
