import { RequestForm } from "@/components/requests/RequestForm";
import { SectionHeading } from "@/components/ui";
import { getDictionary } from "@/lib/i18n";
import { SponsorshipForm } from "./SponsorshipForm";

export async function DedicationSection() {
  const { requests, participate } = await getDictionary();
  return (
    <section id="dedicace" aria-labelledby="dedicace-heading">
      <SectionHeading id="dedicace-heading" title={participate.dedication} />
      <p className="my-4 text-muted">{requests.intro}</p>
      <RequestForm labels={requests.form} />
    </section>
  );
}

export async function SponsorshipSection() {
  const { participate: { sponsorship } } = await getDictionary();
  return (
    <section id="commandite" aria-labelledby="commandite-heading">
      <SectionHeading id="commandite-heading" title={sponsorship.title} />
      <p className="my-4 text-muted">{sponsorship.intro}</p>
      <SponsorshipForm labels={sponsorship} />
    </section>
  );
}
