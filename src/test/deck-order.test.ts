import { describe, expect, it } from "vitest";
import { slides } from "@/components/deck/registry";

describe("Investor presentation sequence", () => {
  it("keeps the presentation to 12 slides", () => {
    expect(slides).toHaveLength(12);
  });

  it("starts with the product cover and ends with the summary video", () => {
    expect(slides[0]?.id).toBe("cover");
    expect(slides.at(-1)?.id).toBe("video");
  });
});