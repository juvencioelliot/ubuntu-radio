import { beforeEach, describe, expect, it, vi } from "vitest";
import { addRequest } from "@/lib/requests-store";
import { submitRequest } from "./actions";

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
