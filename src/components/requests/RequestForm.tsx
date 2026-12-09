"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { submitRequest } from "@/app/[lang]/dedicaces/actions";
import type { Dictionary } from "@/lib/i18n";
import {
  maxShoutOuts,
  requestFieldNames,
  requestFields,
  shoutOutMaxLength,
  type RequestFormState,
} from "./request-fields";

const inputClass =
  "w-full rounded-xl border border-muted bg-background px-3 py-2.5 text-foreground";
const buttonClass =
  "min-h-11 w-full rounded-xl bg-primary px-5 py-2.5 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60 sm:w-auto";

type Labels = Dictionary["requests"]["form"];

export function RequestForm({ labels }: { labels: Labels }) {
  const [attempt, setAttempt] = useState(0);

  return <Form key={attempt} labels={labels} onReset={() => setAttempt(attempt + 1)} />;
}

function Form({ labels, onReset }: { labels: Labels; onReset: () => void }) {
  const [state, action, pending] = useActionState(submitRequest, "idle" as RequestFormState);
  const [values, setValues] = useState({
    listenerName: "",
    song: "",
    artist: "",
    dedicatedTo: "",
    message: "",
  });
  const [shoutOuts, setShoutOuts] = useState(() => Array<string>(maxShoutOuts).fill(""));

  return (
    <div className="rounded-3xl border border-border bg-surface p-5 sm:p-8">
      <div role="status">
        {state === "received" && <p className="mb-5 font-semibold">{labels.received}</p>}
      </div>
      {state === "received" ? (
        <button type="button" onClick={onReset} className={buttonClass}>
          {labels.sendAnother}
        </button>
      ) : (
        <form action={action} aria-busy={pending} className="space-y-6">
          <p className="text-sm text-muted">{labels.requiredFields}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {requestFieldNames.map((name) => {
              const props = {
                id: name,
                name,
                ...requestFields[name],
                className: inputClass,
                value: values[name],
                onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  setValues({ ...values, [name]: event.target.value });
                },
              };
              return (
                <label
                  key={name}
                  htmlFor={name}
                  className={name === "message" ? "block space-y-1.5 sm:col-span-2" : "block space-y-1.5"}
                >
                  <span className="block text-sm font-semibold">{labels.fields[name]}</span>
                  {name === "message" ? <textarea {...props} rows={4} /> : <input {...props} />}
                </label>
              );
            })}
          </div>

          <fieldset>
            <legend className="text-sm font-semibold">{labels.shoutOuts}</legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-3">
              {shoutOuts.map((value, index) => {
                const id = `shout-out-${index + 1}`;
                return (
                  <label key={id} htmlFor={id} className="block space-y-1.5">
                    <span className="block text-sm text-muted">
                      {labels.shoutOut.replace("{number}", String(index + 1))}
                    </span>
                    <input
                      id={id}
                      name="shoutOuts"
                      maxLength={shoutOutMaxLength}
                      value={value}
                      onChange={(event) => {
                        setShoutOuts(
                          shoutOuts.map((current, i) => (i === index ? event.target.value : current)),
                        );
                      }}
                      className={inputClass}
                    />
                  </label>
                );
              })}
            </div>
          </fieldset>

          <p className="text-sm text-muted">{labels.publicNotice}</p>
          {state === "invalid" && <p role="alert" className="font-medium">{labels.invalid}</p>}
          {state === "unavailable" && <p role="alert" className="font-medium">{labels.unavailable}</p>}
          <button type="submit" disabled={pending} className={buttonClass}>
            {pending ? labels.sending : labels.submit}
          </button>
        </form>
      )}
    </div>
  );
}
