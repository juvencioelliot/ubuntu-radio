"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/types";

export interface DonationLabels {
  formTitle: string;
  frequencyLabel: string;
  once: string;
  monthly: string;
  amountLabel: string;
  otherAmount: string;
  otherAmountHint: string;
  perMonth: string;
  submit: string;
  submitNoAmount: string;
  demoTitle: string;
  demoBody: string;
  reset: string;
  taxNote: string;
}

const PRESETS = [10, 25, 50, 100];
const MIN_AMOUNT = 1;

/** Parses "25", "25.5" or "25,50"; NaN when empty or invalid. */
export function parseAmount(raw: string): number {
  const trimmed = raw.trim().replace(",", ".");
  return trimmed === "" ? NaN : Number(trimmed);
}

/** CAD in the locale's style; whole dollars without decimals, otherwise 2 decimals. */
export function formatCad(amount: number, locale: Locale): string {
  const whole = Number.isInteger(amount);
  return new Intl.NumberFormat(`${locale}-CA`, {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(amount);
}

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
  const hintId = useId();
  const confirmHeadingRef = useRef<HTMLParagraphElement>(null);
  const formHeadingRef = useRef<HTMLHeadingElement>(null);
  const hasSubmittedOnce = useRef(false);

  // Keep keyboard and screen-reader users in the flow: focus the confirmation
  // when it appears, and the form again after "start over".
  useEffect(() => {
    if (submitted) confirmHeadingRef.current?.focus();
    else if (hasSubmittedOnce.current) formHeadingRef.current?.focus();
  }, [submitted]);

  const customValue = parseAmount(custom);
  // Rounded to cents, so what's accepted matches what's displayed.
  const customAmount =
    customValue >= MIN_AMOUNT ? Math.round(customValue * 100) / 100 : null;
  const amount = preset ?? customAmount;
  const amountText = amount
    ? frequency === "monthly"
      ? labels.perMonth.replace("{amount}", formatCad(amount, locale))
      : formatCad(amount, locale)
    : "";

  if (submitted) {
    return (
      <div className="rounded-3xl border border-border bg-surface p-6">
        <p ref={confirmHeadingRef} tabIndex={-1} className="text-2xl font-bold">
          {labels.demoTitle}
        </p>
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
    `cursor-pointer rounded-full border px-4 py-2.5 text-center font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)] ${
      active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-surface-2"
    }`;

  return (
    <form
      className="space-y-6 rounded-3xl border border-border bg-surface p-6"
      onSubmit={(e) => {
        e.preventDefault();
        if (!amount) return;
        hasSubmittedOnce.current = true;
        setSubmitted(true);
      }}
    >
      <h2 ref={formHeadingRef} tabIndex={-1} className="text-2xl font-bold">
        {labels.formTitle}
      </h2>

      <fieldset>
        <legend className="mb-2 text-sm font-semibold text-muted">{labels.frequencyLabel}</legend>
        <div className="grid grid-cols-2 gap-2">
          {(["once", "monthly"] as const).map((f) => (
            <label key={f} className={choice(frequency === f)}>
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
            <label key={value} className={choice(preset === value)}>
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
              {formatCad(value, locale)}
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
          min={MIN_AMOUNT}
          step="0.01"
          value={custom}
          aria-describedby={hintId}
          onChange={(e) => {
            setCustom(e.target.value);
            // Only typing a value replaces the preset; tabbing through doesn't.
            if (e.target.value.trim() !== "") setPreset(null);
          }}
          className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5"
        />
        <p id={hintId} className="mt-1 text-xs text-muted">
          {labels.otherAmountHint.replace("{min}", formatCad(MIN_AMOUNT, locale))}
        </p>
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
