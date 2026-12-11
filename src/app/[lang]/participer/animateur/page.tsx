import type { Metadata } from "next";
import { io } from "next/cache";
import { SectionHeading } from "@/components/ui";
import { listSponsorships } from "@/lib/sponsorship-store";
import { HostLogin } from "@/components/requests/HostLogin";
import { hasHostSession } from "./session";
import { Suspense } from "react";
import { MarkPlayedForm } from "@/components/requests/MarkPlayedForm";
import { STATION_TIME_ZONE } from "@/lib/config";
import { getDictionary, getLocale, type Dictionary } from "@/lib/i18n";
import { listRequests } from "@/lib/requests-store";
import type { Locale } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  const { participate } = await getDictionary();
  return { title: participate.host.title, robots: { index: false, follow: false } };
}

export default async function HostPage() {
  const [{ requests, participate }, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-10 md:py-14">
      <h1 className="text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
        {participate.host.title}
      </h1>
      <Suspense fallback={<p role="status" className="text-muted">{participate.host.loading}</p>}>
        <HostInbox requests={requests} labels={participate.host} locale={locale} />
      </Suspense>
    </div>
  );
}

async function HostInbox({ requests, labels, locale }: {
  requests: Dictionary["requests"];
  labels: Dictionary["participate"]["host"];
  locale: Locale;
}) {
  await io();
  if (!(await hasHostSession())) return <HostLogin labels={requests.host.login} />;

  const date = new Intl.DateTimeFormat(`${locale}-CA`, {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: STATION_TIME_ZONE,
  });
  return (
    <>
      <section className="space-y-4">
        <SectionHeading title={requests.host.title} />
        <RequestList labels={requests.host} fields={requests.form.fields} date={date} />
      </section>
      <section className="space-y-4">
        <SectionHeading title={labels.proposals} />
        <ProposalList labels={labels} date={date} />
      </section>
    </>
  );
}

async function ProposalList({ labels, date }: {
  labels: Dictionary["participate"]["host"];
  date: Intl.DateTimeFormat;
}) {
  const proposals = await listSponsorships().catch(() => null);
  if (!proposals) return <p role="alert">{labels.loadError}</p>;
  if (!proposals.length) return <p className="text-muted">{labels.empty}</p>;

  return (
    <ol className="divide-y divide-border-soft">
      {proposals.map((proposal) => (
        <li key={proposal.id} className="space-y-2 py-4 wrap-anywhere">
          <h3 className="text-xl">{proposal.organization}</h3>
          <time className="block text-sm text-muted" dateTime={proposal.createdAt}>
            {date.format(new Date(proposal.createdAt))}
          </time>
          <p>{proposal.email}</p>
          <p className="whitespace-pre-wrap">{proposal.proposal}</p>
        </li>
      ))}
    </ol>
  );
}

async function RequestList({
  labels,
  fields,
  date,
}: {
  labels: Dictionary["requests"]["host"];
  fields: Dictionary["requests"]["form"]["fields"];
  date: Intl.DateTimeFormat;
}) {
  const requests = await listRequests().catch(() => null);
  if (!requests) return <p role="alert">{labels.loadError}</p>;
  if (!requests.length) return <p className="text-muted">{labels.empty}</p>;

  return (
    <ul className="space-y-4">
      {requests.map((request) => (
        <li key={request.id} className="space-y-4 rounded-2xl border border-border bg-surface p-5 wrap-anywhere">
          <div className="flex flex-wrap justify-between gap-2">
            <div className="min-w-0">
              <h3 className="text-xl font-bold">{request.song}</h3>
              {request.artist && <p className="text-muted">{request.artist}</p>}
            </div>
            <p
              id={`status-${request.id}`}
              tabIndex={-1}
              className="self-start rounded-full bg-surface-2 px-3 py-1 text-sm font-semibold"
            >
              {labels.status[request.status]}
            </p>
          </div>
          <time dateTime={request.createdAt} className="block text-sm text-muted">
            {date.format(new Date(request.createdAt))}
          </time>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted">{labels.listener}</dt>
              <dd>{request.listenerName}</dd>
            </div>
            {request.dedicatedTo && (
              <div>
                <dt className="text-sm text-muted">{fields.dedicatedTo}</dt>
                <dd>{request.dedicatedTo}</dd>
              </div>
            )}
            {request.message && (
              <div className="sm:col-span-2">
                <dt className="text-sm text-muted">{fields.message}</dt>
                <dd className="whitespace-pre-wrap">{request.message}</dd>
              </div>
            )}
            {request.shoutOuts.length > 0 && (
              <div className="sm:col-span-2">
                <dt className="text-sm text-muted">{labels.shoutOuts}</dt>
                <dd>{request.shoutOuts.join(", ")}</dd>
              </div>
            )}
          </dl>
          <MarkPlayedForm
            id={request.id}
            status={request.status}
            statusId={`status-${request.id}`}
            labels={labels}
          />
        </li>
      ))}
    </ul>
  );
}
