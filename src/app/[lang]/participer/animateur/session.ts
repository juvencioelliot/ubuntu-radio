import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const cookieName = "ubuntu-radio-host";
const lifetime = 8 * 60 * 60;

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

function signature(password: string, expires: string) {
  return createHmac("sha256", password).update(`ubuntu-radio-host:${expires}`).digest("hex");
}

export async function startHostSession(input: FormDataEntryValue | null) {
  const password = process.env.HOST_PASSWORD;
  if (!password || typeof input !== "string" || !timingSafeEqual(digest(input), digest(password))) {
    return false;
  }

  const expires = String(Math.floor(Date.now() / 1000) + lifetime);
  (await cookies()).set(cookieName, `${expires}.${signature(password, expires)}`, {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: lifetime,
  });
  return true;
}

export async function hasHostSession() {
  const token = (await cookies()).get(cookieName)?.value;
  const password = process.env.HOST_PASSWORD;
  const match = token?.match(/^(\d+)\.([a-f0-9]{64})$/);
  if (!password || !match || Number(match[1]) <= Date.now() / 1000) return false;
  return timingSafeEqual(Buffer.from(match[2], "hex"), Buffer.from(signature(password, match[1]), "hex"));
}
