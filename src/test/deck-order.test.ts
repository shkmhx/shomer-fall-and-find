import { describe, expect, it } from "vitest";
import { slides } from "@/components/deck/registry";

describe("Investor presentation sequence", () => {
  it("keeps 9 slides (with the survey) after removing the business model, market, ask, tech and roadmap slides", () => {
    expect(slides).toHaveLength(9);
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
    expect(slides[7]?.id).toBe("video");
  });

  it("removes the sensors/tech slide", () => {
    expect(slides.some((slide) => slide.id === "tech")).toBe(false);
  });

  it("shows the survey as slide 5 and the Watch-Me comparison as slide 6", () => {
    expect(slides[4]?.id).toBe("survey");
    expect(slides[5]?.id).toBe("watch-me");
  });

  it("removes the roadmap slide", () => {
    expect(slides.some((slide) => slide.id === "roadmap")).toBe(false);
  });

  it("starts with the product cover and ends with the team", () => {
    expect(slides[0]?.id).toBe("cover");
    expect(slides.at(-1)?.id).toBe("team");
  });
});