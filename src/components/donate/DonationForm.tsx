"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/types";

export interface DonationLabels {
  formTitle: string;
  frequencyLabel: string;
  once: string;
  monthly: string;
  amountLabel: string;
  otherAmount: string;
  submit: string;
  submitNoAmount: string;
  demoTitle: string;
  demoBody: string;
  reset: string;
  taxNote: string;
}

const PRESETS = [10, 25, 50, 100];

/**
 * Demo-only donation form: nothing is charged. Payments (e.g. Zeffy or Stripe)
 * plug in here later. OWNER: Claude.
 */
export function DonationForm({ locale, labels }: { locale: Locale; labels: DonationLabels }) {
  const [frequency, setFrequency] = useState<"once" | "monthly">("once");
  const [preset, setPreset] = useState<number | null>(25);
  const [custom, setCustom] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const customId = useId();

  const money = new Intl.NumberFormat(`${locale}-CA`, {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  });
  const customValue = Number(custom.replace(",", "."));
  const amount = preset ?? (customValue > 0 ? customValue : null);
  const amountText = amount
    ? `${money.format(amount)}${frequency === "monthly" ? ` / ${labels.monthly.toLowerCase()}` : ""}`
    : "";

  if (submitted) {
    return (
      <div className="rounded-3xl border border-border bg-surface p-6" role="status">
        <p className="text-2xl font-bold">{labels.demoTitle}</p>
        <p className="mt-2 text-muted">{labels.demoBody}</p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 rounded-full border border-border px-5 py-2.5 font-medium hover:bg-surface-2"
        >
          {labels.reset}
        </button>
      </div>
    );
  }

  const choice = (active: boolean) =>
    `rounded-full border px-4 py-2.5 text-center font-semibold transition-colors ${
      active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-surface-2"
    }`;

  return (
    <form
      className="space-y-6 rounded-3xl border border-border bg-surface p-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (amount) setSubmitted(true);
      }}
    >
      <h2 className="text-2xl font-bold">{labels.formTitle}</h2>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-muted">{labels.frequencyLabel}</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["once", "monthly"] as const).map((f) => (
            <label key={f} className={`cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--focus)] ${choice(frequency === f)}`}>
              <input
                type="radio"
                name="frequency"
                value={f}
                checked={frequency === f}
                onChange={() => setFrequency(f)}
                className="sr-only"
              />
              {labels[f]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-muted">{labels.amountLabel}</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PRESETS.map((value) => (
            <label key={value} className={`cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[var(--focus)] ${choice(preset === value)}`}>
              <input
                type="radio"
                name="amount"
                value={value}
                checked={preset === value}
                onChange={() => {
                  setPreset(value);
                  setCustom("");
                }}
                className="sr-only"
              />
              {money.format(value)}
            </label>
          ))}
        </div>
        <label htmlFor={customId} className="mt-3 block text-sm font-medium">
          {labels.otherAmount}
        </label>
        <input
          id={customId}
          type="number"
          inputMode="decimal"
          min={1}
          step="any"
          value={custom}
          onChange={(e) => {
            setCustom(e.target.value);
            setPreset(null);
          }}
          onFocus={() => setPreset(null)}
          className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5"
        />
      </fieldset>

      <button
        type="submit"
        disabled={!amount}
        className="w-full rounded-full bg-primary px-5 py-3 text-lg font-semibold text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {amount ? labels.submit.replace("{amount}", amountText) : labels.submitNoAmount}
      </button>
      <p className="text-xs text-muted">{labels.taxNote}</p>
    </form>
  );
}
