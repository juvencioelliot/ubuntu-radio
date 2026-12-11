export const sponsorshipFields = {
  organization: 120,
  email: 254,
  proposal: 1500,
} as const;

export type SponsorshipState = "idle" | "invalid" | "received" | "unavailable";
