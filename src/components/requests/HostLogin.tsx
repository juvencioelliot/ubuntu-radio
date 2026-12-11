"use client";

import { useActionState } from "react";
import { loginHost } from "@/app/[lang]/participer/actions";
import type { Dictionary } from "@/lib/i18n";

export function HostLogin({ labels }: { labels: Dictionary["requests"]["host"]["login"] }) {
  const [result, action, pending] = useActionState(loginHost, null);
  return (
    <form action={action} className="grid max-w-sm gap-3">
      <label htmlFor="host-password" className="font-semibold">{labels.password}</label>
      <input id="host-password" name="password" type="password" autoComplete="current-password"
        required className="min-h-11 border border-border bg-surface px-3" />
      <button disabled={pending} className="min-h-11 bg-primary px-4 font-semibold text-primary-foreground">
        {labels.submit}
      </button>
      {result === false && <p role="alert">{labels.error}</p>}
    </form>
  );
}
