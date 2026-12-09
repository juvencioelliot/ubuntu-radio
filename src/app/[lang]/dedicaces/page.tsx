import type { Metadata } from "next";
import { RequestForm } from "@/components/requests/RequestForm";
import { getDictionary } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { requests } = await getDictionary();
  return { title: requests.title, description: requests.intro };
}

export default async function RequestsPage() {
  const { requests } = await getDictionary();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 md:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
        {requests.title}
      </h1>
      <p className="mt-3 mb-7 max-w-prose text-muted">{requests.intro}</p>
      <RequestForm labels={requests.form} />
    </div>
  );
}
