"use server";

import { sponsorshipFields, type SponsorshipState } from "@/components/participate/sponsorship-fields";
import { addSponsorship } from "@/lib/sponsorship-store";

export async function submitSponsorship(_state: SponsorshipState, data: FormData): Promise<SponsorshipState> {
  if (!(data instanceof FormData)) return "invalid";
  function read(name: keyof typeof sponsorshipFields) {
    const entries = data.getAll(name);
    const value = entries[0];
    if (entries.length === 1 && typeof value === "string" && value.length <= sponsorshipFields[name]) {
      return value.trim();
    }
  }

  const organization = read("organization");
  const email = read("email");
  const proposal = read("proposal");
  if (!organization || !email || !proposal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "invalid";

  try {
    await addSponsorship({ organization, email, proposal });
    return "received";
  } catch {
    return "unavailable";
  }
}
