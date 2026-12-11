import "server-only";

import { randomUUID } from "node:crypto";
import { getRedis } from "@/lib/requests-store";

const proposalsKey = `ubuntu-radio:${process.env.VERCEL_ENV ?? "development"}:sponsorships`;

export async function addSponsorship(input: { organization: string; email: string; proposal: string }) {
  const id = randomUUID();
  await getRedis().hsetnx(proposalsKey, id, {
    ...input, id, createdAt: new Date().toISOString(), status: "new",
  });
}
