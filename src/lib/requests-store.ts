import "server-only";

import { randomUUID } from "node:crypto";
import { Redis } from "@upstash/redis";
import type { DedicationRequest } from "@/lib/types";

type NewRequest = Omit<DedicationRequest, "id" | "createdAt" | "status">;

const REQUESTS_KEY = `ubuntu-radio:${process.env.VERCEL_ENV ?? "development"}:dedications`;
let redis: Redis | undefined;

export function getRedis(): Redis {
  if (redis) return redis;

  const options = { signal: () => AbortSignal.timeout(5000) };
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    redis = Redis.fromEnv(options);
    return redis;
  }

  const { KV_REST_API_URL: url, KV_REST_API_TOKEN: token } = process.env;
  if (!url || !token) throw new Error("Redis credentials are missing");

  redis = new Redis({ url, token, ...options });
  return redis;
}

export async function addRequest(input: NewRequest): Promise<void> {
  const request: DedicationRequest = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  };

  await getRedis().hsetnx(REQUESTS_KEY, request.id, request);
}

export async function listRequests(): Promise<DedicationRequest[]> {
  const requests = await getRedis().hgetall<Record<string, DedicationRequest>>(REQUESTS_KEY);
  return Object.values(requests ?? {}).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function markPlayed(id: string): Promise<void> {
  const client = getRedis();
  const request = await client.hget<DedicationRequest>(REQUESTS_KEY, id);
  if (request?.status !== "new") return;

  // This is the only update to a request. Concurrent calls write the same value.
  await client.hset(REQUESTS_KEY, { [id]: { ...request, status: "played" } });
}
