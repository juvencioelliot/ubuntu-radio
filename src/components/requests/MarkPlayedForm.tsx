"use client";

import { useActionState } from "react";
import { playRequest } from "@/app/[lang]/dedicaces/actions";
import type { Dictionary } from "@/lib/i18n";

type Labels = Dictionary["requests"]["host"];

export function MarkPlayedForm({ id, labels }: { id: string; labels: Labels }) {
  const [saved, action, pending] = useActionState(playRequest.bind(null, id), true);

  return (
    <form action={action} className="space-y-2">
      <button
        type="submit"
        disabled={pending}
        className="min-h-11 rounded-xl bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground hover:bg-secondary/90 disabled:opacity-60"
      >
        {pending ? labels.saving : labels.markPlayed}
      </button>
      {!saved && !pending && <p role="alert" className="text-sm">{labels.saveError}</p>}
    </form>
  );
}
