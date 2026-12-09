export const requestFields = {
  listenerName: { maxLength: 80, required: true },
  song: { maxLength: 120, required: true },
  artist: { maxLength: 120, required: false },
  dedicatedTo: { maxLength: 80, required: false },
  message: { maxLength: 500, required: false },
} as const;

export const maxShoutOuts = 3;
export const shoutOutMaxLength = 80;

type RequestField = keyof typeof requestFields;
export const requestFieldNames = Object.keys(requestFields) as RequestField[];

export type RequestFormState = "idle" | "invalid" | "unavailable" | "received";
