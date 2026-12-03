import { describe, expect, it } from "vitest";
import { slides } from "@/components/deck/registry";

describe("Investor presentation sequence", () => {
  it("keeps the presentation to 13 slides", () => {
    expect(slides).toHaveLength(13);
  });

  it("starts with the product cover and ends with the team", () => {
    expect(slides[0]?.id).toBe("cover");
    expect(slides.at(-1)?.id).toBe("team");
  });
});