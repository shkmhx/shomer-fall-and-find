import { describe, expect, it } from "vitest";
import { slides } from "@/components/deck/registry";

describe("Investor presentation sequence", () => {
  it("keeps 10 slides after removing the business model, market and ask", () => {
    expect(slides).toHaveLength(10);
  });

  it("removes the business-model slide from the presentation", () => {
    expect(slides.some((slide) => slide.id === "revenue")).toBe(false);
  });

  it("removes the market slide and moves health funds to slide 7", () => {
    expect(slides.some((slide) => slide.id === "market")).toBe(false);
    expect(slides[6]?.id).toBe("health-funds");
  });

  it("removes the fundraising ask slide", () => {
    expect(slides.some((slide) => slide.id === "ask")).toBe(false);
    expect(slides[8]?.id).toBe("video");
  });

  it("starts with the product cover and ends with the team", () => {
    expect(slides[0]?.id).toBe("cover");
    expect(slides.at(-1)?.id).toBe("team");
  });
});