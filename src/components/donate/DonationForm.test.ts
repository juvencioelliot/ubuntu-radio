import { describe, expect, it } from "vitest";
import { formatCad, parseAmount } from "./DonationForm";

// Intl may use a non-breaking space before "$" in French.
const norm = (s: string) => s.replace(/ | /g, " ");

describe("formatCad", () => {
  it("formats whole dollars without decimals", () => {
    expect(norm(formatCad(25, "en"))).toBe("$25");
    expect(norm(formatCad(25, "fr"))).toBe("25 $");
  });
  it("keeps cents instead of rounding", () => {
    expect(norm(formatCad(25.5, "en"))).toBe("$25.50");
    expect(norm(formatCad(25.5, "fr"))).toBe("25,50 $");
  });
});

describe("parseAmount", () => {
  it("accepts dot and comma decimals", () => {
    expect(parseAmount("25.50")).toBe(25.5);
    expect(parseAmount("25,50")).toBe(25.5);
  });
  it("returns NaN for empty input", () => {
    expect(parseAmount("  ")).toBeNaN();
  });
});
