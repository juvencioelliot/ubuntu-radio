import { describe, expect, it } from "vitest";
import { episodes, episodesForShow, latestEpisodes } from "./episodes";
import { getShow } from "./shows";

describe("episodes", () => {
  it("have unique slugs and point to existing shows", () => {
    expect(new Set(episodes.map((e) => e.slug)).size).toBe(episodes.length);
    for (const e of episodes) expect(getShow(e.showSlug), e.slug).toBeDefined();
  });

  it("use real calendar dates", () => {
    for (const e of episodes) {
      expect(e.airedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(`${e.airedOn}T12:00:00Z`).toISOString().slice(0, 10)).toBe(e.airedOn);
    }
  });

  it("latestEpisodes sorts newest first and applies the limit", () => {
    const list = latestEpisodes();
    for (let i = 1; i < list.length; i++) {
      expect(list[i - 1].airedOn >= list[i].airedOn).toBe(true);
    }
    expect(latestEpisodes(2)).toEqual(list.slice(0, 2));
  });

  it("episodesForShow keeps only that show's episodes", () => {
    const list = episodesForShow("entre-deux-mondes");
    expect(list.length).toBeGreaterThan(0);
    expect(list.every((e) => e.showSlug === "entre-deux-mondes")).toBe(true);
  });
});
