import { describe, expect, it } from "vitest";
import { slides } from "@/components/deck/registry";

describe("Investor presentation sequence", () => {
  it("keeps 12 slides after removing the business model", () => {
    expect(slides).toHaveLength(12);
  });

  it("removes the business-model slide from the presentation", () => {
    expect(slides.some((slide) => slide.id === "revenue")).toBe(false);
  });

  it("starts with the product cover and ends with the team", () => {
    expect(slides[0]?.id).toBe("cover");
    expect(slides.at(-1)?.id).toBe("team");
  });
});