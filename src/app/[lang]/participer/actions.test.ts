import { randomUUID } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { addRequest, markPlayed } from "@/lib/requests-store";
import { loginHost, playRequest, submitRequest } from "./actions";

const jar = vi.hoisted(() => new Map<string, string>());
vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => ({ value: jar.get(name) }),
    set: (name: string, value: string) => jar.set(name, value),
  }),
}));
vi.mock("next/cache", () => ({ refresh: vi.fn() }));
vi.mock("@/lib/requests-store", () => ({ addRequest: vi.fn(), markPlayed: vi.fn() }));

function makeRequest() {
  const data = new FormData();
  data.set("listenerName", " Hana ");
  data.set("song", " A song ");
  return data;
}

beforeEach(() => vi.resetAllMocks());

describe("submitRequest", () => {
  it("saves trimmed values and keeps only filled shout-outs in order", async () => {
    const data = makeRequest();
    data.append("shoutOuts", " Chris ");
    data.append("shoutOuts", " ");
    data.append("shoutOuts", " Camille ");

    await expect(submitRequest("idle", data)).resolves.toBe("received");
    expect(addRequest).toHaveBeenCalledOnce();
    expect(addRequest).toHaveBeenCalledWith({
      listenerName: "Hana",
      song: "A song",
      shoutOuts: ["Chris", "Camille"],
    });
  });

  it.each([
    ["a blank required field", (data: FormData) => data.set("song", "  ")],
    ["a title over the length limit", (data: FormData) => data.set("song", "a".repeat(121))],
    ["a message over the length limit", (data: FormData) => data.set("message", "a".repeat(501))],
    ["a file in a text field", (data: FormData) => data.set("artist", new Blob(["artist"]))],
    ["duplicate song fields", (data: FormData) => data.append("song", "Another song")],
    ["an overlong shout-out", (data: FormData) => data.append("shoutOuts", "a".repeat(81))],
    ["four shout-outs", (data: FormData) => {
      for (const name of ["A", "B", "C", "D"]) data.append("shoutOuts", name);
    }],
  ])("rejects %s before writing to Redis", async (_description, change) => {
    const data = makeRequest();
    change(data);

    await expect(submitRequest("idle", data)).resolves.toBe("invalid");
    expect(addRequest).not.toHaveBeenCalled();
  });

  it("reports an unavailable store instead of confirming receipt", async () => {
    vi.mocked(addRequest).mockRejectedValue(new Error("Redis unavailable"));

    await expect(submitRequest("idle", makeRequest())).resolves.toBe("unavailable");
  });
});

describe("host access", () => {
  const id = randomUUID();
  const password = randomUUID();

  async function login(value: string) {
    const data = new FormData();
    data.set("password", value);
    return loginHost(null, data);
  }

  beforeEach(() => {
    jar.clear();
    vi.stubEnv("HOST_PASSWORD", password);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.useRealTimers();
  });

  it("requires a session even for a direct action call", async () => {
    expect(await login(randomUUID())).toBe(false);
    expect(await playRequest(id)).toBe(false);
    expect(markPlayed).not.toHaveBeenCalled();
  });

  it("fails closed without a configured password", async () => {
    vi.stubEnv("HOST_PASSWORD", "");
    expect(await login("")).toBe(false);
    expect(await playRequest(id)).toBe(false);
    expect(markPlayed).not.toHaveBeenCalled();
  });

  it("accepts a signed session and rejects changes to its expiry", async () => {
    expect(await login(password)).toBe(true);
    expect(await playRequest(id)).toBe(true);
    expect(markPlayed).toHaveBeenCalledWith(id);
    const [[name, token]] = jar;
    jar.set(name, "9" + token);
    expect(await playRequest(id)).toBe(false);
    expect(markPlayed).toHaveBeenCalledTimes(1);
  });

  it("invalidates sessions on password rotation and expiry", async () => {
    vi.useFakeTimers();
    await login(password);
    vi.stubEnv("HOST_PASSWORD", randomUUID());
    expect(await playRequest(id)).toBe(false);
    vi.stubEnv("HOST_PASSWORD", password);
    vi.advanceTimersByTime(8 * 60 * 60 * 1000);
    expect(await playRequest(id)).toBe(false);
    expect(markPlayed).not.toHaveBeenCalled();
  });
});
