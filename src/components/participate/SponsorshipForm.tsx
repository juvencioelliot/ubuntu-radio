"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { submitSponsorship } from "@/app/[lang]/participer/sponsorship-action";
import { Button } from "@/components/ui";
import type { Dictionary } from "@/lib/i18n";
import { sponsorshipFields } from "./sponsorship-fields";

export function SponsorshipForm({ labels }: { labels: Dictionary["participate"]["sponsorship"] }) {
  const [state, action, pending] = useActionState(submitSponsorship, "idle");
  const [values, setValues] = useState({ organization: "", email: "", proposal: "" });
  const emailHint = useId();
  const receipt = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (state === "received") receipt.current?.focus();
  }, [state]);

  if (state === "received") return <p tabIndex={-1} ref={receipt} className="font-semibold">{labels.received}</p>;

  return (
    <form action={action} aria-busy={pending} className="space-y-4 border-t border-border-soft pt-5">
      <p className="text-sm text-muted">{labels.required}</p>
      {(["organization", "email", "proposal"] as const).map((name) => {
        const props = {
          name, required: true, maxLength: sponsorshipFields[name], value: values[name],
          className: "w-full min-w-0 border border-border bg-surface px-3 py-2.5",
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            setValues({ ...values, [name]: event.target.value }),
        };
        return (
          <label key={name} className="block space-y-1.5">
            <span className="block text-sm font-semibold">{labels[name]}</span>
            {name === "proposal" ? <textarea {...props} rows={5} /> :
              <input {...props} aria-describedby={name === "email" ? emailHint : undefined} type={name === "email" ? "email" : "text"} autoComplete={name} />}
          </label>
        );
      })}
      <p id={emailHint} className="text-sm text-muted">{labels.emailUse}</p>
      {state === "invalid" || state === "unavailable" ? <p role="alert">{labels[state]}</p> : null}
      <Button variant="outline" type="submit" disabled={pending}>{pending ? labels.sending : labels.submit}</Button>
    </form>
  );
}
