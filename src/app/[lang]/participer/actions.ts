"use server";

import { refresh } from "next/cache";
import {
  maxShoutOuts,
  requestFieldNames,
  requestFields,
  shoutOutMaxLength,
  type RequestFormState,
} from "@/components/requests/request-fields";
import { addRequest, markPlayed } from "@/lib/requests-store";

import { hasHostSession, startHostSession } from "./animateur/session";

export async function loginHost(_previous: boolean | null, data: FormData): Promise<boolean> {
  return data instanceof FormData && startHostSession(data.get("password"));
}

export async function submitRequest(
  _state: RequestFormState,
  formData: FormData,
): Promise<RequestFormState> {
  if (!(formData instanceof FormData)) return "invalid";

  const values = {} as Record<(typeof requestFieldNames)[number], string>;
  for (const name of requestFieldNames) {
    const entries = formData.getAll(name);
    const [entry = ""] = entries;
    if (entries.length > 1 || typeof entry !== "string") return "invalid";

    const { maxLength, required } = requestFields[name];
    const trimmed = entry.trim();
    if (entry.length > maxLength || (required && !trimmed)) return "invalid";
    values[name] = trimmed;
  }

  const entries = formData.getAll("shoutOuts");
  if (entries.length > maxShoutOuts) return "invalid";

  const shoutOuts: string[] = [];
  for (const entry of entries) {
    if (typeof entry !== "string" || entry.length > shoutOutMaxLength) return "invalid";
    const trimmed = entry.trim();
    if (trimmed) shoutOuts.push(trimmed);
  }

  try {
    await addRequest({
      listenerName: values.listenerName,
      song: values.song,
      artist: values.artist || undefined,
      dedicatedTo: values.dedicatedTo || undefined,
      message: values.message || undefined,
      shoutOuts,
    });
    return "received";
  } catch {
    return "unavailable";
  }
}

export async function playRequest(id: string): Promise<boolean> {
  if (typeof id !== "string" || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id)) {
    return false;
  }

  if (!(await hasHostSession())) return false;

  try {
    await markPlayed(id);
  } catch {
    return false;
  }

  refresh();
  return true;
}
