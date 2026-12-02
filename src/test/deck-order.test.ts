import { describe, expect, it } from "vitest";
import { slides } from "@/components/deck/registry";

describe("Investor presentation sequence", () => {
  it("keeps the presentation to 12 slides", () => {
    expect(slides).toHaveLength(12);
  });

  it("follows the investor narrative from problem to investment and closing", () => {
    expect(slides.map((slide) => slide.id)).toEqual([
      "cover",
      "aftermath",
      "competitors",
      "market",
      "reveal",
      "flow",
      "tech",
      "health-funds",
      "revenue",
      "roadmap",
      "ask",
      "video",
    ]);
  });
});