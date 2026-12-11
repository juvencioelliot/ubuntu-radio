import "server-only";

import { randomUUID } from "node:crypto";
import { getRedis } from "@/lib/requests-store";

const proposalsKey = `ubuntu-radio:${process.env.VERCEL_ENV ?? "development"}:sponsorships`;

type ProposalInput = { organization: string; email: string; proposal: string };
type SavedProposal = ProposalInput & { id: string; createdAt: string; status: "new" };

export async function addSponsorship(input: ProposalInput) {
  const id = randomUUID();
  await getRedis().hsetnx(proposalsKey, id, {
    ...input, id, createdAt: new Date().toISOString(), status: "new",
  });
}

export async function listSponsorships(): Promise<SavedProposal[]> {
  const proposals = await getRedis().hgetall<Record<string, SavedProposal>>(proposalsKey);
  return Object.values(proposals ?? {}).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
