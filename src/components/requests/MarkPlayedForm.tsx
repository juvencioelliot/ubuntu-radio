"use client";

import { useActionState, useEffect } from "react";
import { playRequest } from "@/app/[lang]/participer/actions";
import type { Dictionary } from "@/lib/i18n";
import type { DedicationRequest } from "@/lib/types";

type Labels = Dictionary["requests"]["host"];

export function MarkPlayedForm({
  id,
  status,
  statusId,
  labels,
}: {
  id: string;
  status: DedicationRequest["status"];
  statusId: string;
  labels: Labels;
}) {
  const [saved, action, pending] = useActionState<boolean | null>(playRequest.bind(null, id), null);

  useEffect(() => {
    if (saved && status === "played") document.getElementById(statusId)?.focus();
  }, [saved, status, statusId]);

  if (status !== "new") return null;

  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (pending) event.preventDefault();
      }}
      aria-busy={pending}
      className="space-y-2"
    >
      <button
        type="submit"
        aria-disabled={pending}
        className="min-h-11 rounded-xl bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground hover:bg-secondary/90 aria-disabled:opacity-60"
      >
        {pending ? labels.saving : labels.markPlayed}
      </button>
      {saved === false && !pending && <p role="alert" className="text-sm">{labels.saveError}</p>}
    </form>
  );
}
