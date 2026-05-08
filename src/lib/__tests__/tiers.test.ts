import { describe, expect, it } from "vitest";
import { tierForPosition } from "@/lib/tiers";

describe("tierForPosition", () => {
  it("should_return_GENESIS_at_100_and_under", () => {
    expect(tierForPosition(1)).toBe("GENESIS");
    expect(tierForPosition(100)).toBe("GENESIS");
  });

  it("should_return_FOUNDING_at_101_through_1000", () => {
    expect(tierForPosition(101)).toBe("FOUNDING");
    expect(tierForPosition(1000)).toBe("FOUNDING");
  });

  it("should_return_STANDARD_above_1000", () => {
    expect(tierForPosition(1001)).toBe("STANDARD");
  });
});
