import { beforeEach, describe, expect, it, vi } from "vitest";
import { sponsorshipFields } from "@/components/participate/sponsorship-fields";
import { addSponsorship } from "@/lib/sponsorship-store";
import { submitSponsorship } from "./sponsorship-action";

vi.mock("@/lib/sponsorship-store", () => ({ addSponsorship: vi.fn() }));

function proposal() {
  const data = new FormData();
  data.set("organization", " Community centre ");
  data.set("email", " contact@example.org ");
  data.set("proposal", " Sponsor a show ");
  return data;
}

beforeEach(() => vi.resetAllMocks());

describe("submitSponsorship", () => {
  it("confirms receipt after saving the trimmed contact details and proposal", async () => {
    expect(await submitSponsorship("idle", proposal())).toBe("received");
    expect(addSponsorship).toHaveBeenCalledExactlyOnceWith({
      organization: "Community centre", email: "contact@example.org", proposal: "Sponsor a show",
    });
  });

  describe.each(Object.entries(sponsorshipFields))("%s field", (field, limit) => {
    it.each([
      ["missing", (data: FormData) => data.delete(field)],
      ["blank", (data: FormData) => data.set(field, "   ")],
      ["overlong", (data: FormData) => data.set(field, field === "email" ? "a".repeat(limit - 3) + "@x.y" : "a".repeat(limit + 1))],
      ["repeated", (data: FormData) => data.append(field, "second value")],
      ["file", (data: FormData) => data.set(field, new Blob(["attachment"]))],
    ])("rejects a %s field before saving", async (_case, change) => {
      const data = proposal();
      change(data);
      expect(await submitSponsorship("idle", data)).toBe("invalid");
      expect(addSponsorship).not.toHaveBeenCalled();
    });
  });

  it.each(["no-at-sign", "two@@example.org", "two words@example.org"])("rejects malformed email %s", async (email) => {
    const data = proposal();
    data.set("email", email);
    expect(await submitSponsorship("idle", data)).toBe("invalid");
    expect(addSponsorship).not.toHaveBeenCalled();
  });

  it("reports a failed write so the sponsor can retry", async () => {
    vi.mocked(addSponsorship).mockRejectedValueOnce(new Error("Redis unavailable"));
    expect(await submitSponsorship("idle", proposal())).toBe("unavailable");
  });
});
