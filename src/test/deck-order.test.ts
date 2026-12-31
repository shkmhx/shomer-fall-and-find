import { describe, expect, it } from "vitest";
import { slides } from "@/components/deck/registry";

describe("Investor presentation sequence", () => {
  it("keeps 10 slides after moving the app slide to position 4", () => {
    expect(slides).toHaveLength(10);
  });

  it("removes the business-model slide from the presentation", () => {
    expect(slides.some((slide) => slide.id === "revenue")).toBe(false);
  });

  it("removes the market slide and keeps health funds at slide 8", () => {
    expect(slides.some((slide) => slide.id === "market")).toBe(false);
    expect(slides[7]?.id).toBe("health-funds");
  });

  it("removes the fundraising ask slide", () => {
    expect(slides.some((slide) => slide.id === "ask")).toBe(false);
    expect(slides[8]?.id).toBe("video");
  });

  it("removes the sensors/tech slide", () => {
    expect(slides.some((slide) => slide.id === "tech")).toBe(false);
  });

  it("shows the survey as slide 6 and the Watch-Me comparison as slide 7", () => {
    expect(slides[5]?.id).toBe("survey");
    expect(slides[6]?.id).toBe("watch-me");
  });

  it("removes the roadmap slide", () => {
    expect(slides.some((slide) => slide.id === "roadmap")).toBe(false);
  });

  it("moves the former slide 10 to slide 4, followed by the former slide 4", () => {
    expect(slides[0]?.id).toBe("cover");
    expect(slides[2]?.id).toBe("evidence");
    expect(slides[3]?.id).toBe("reveal");
    expect(slides[4]?.id).toBe("flow");
    expect(slides.at(-1)?.id).toBe("team");
  });
});