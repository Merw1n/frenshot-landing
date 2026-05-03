import { describe, expect, it } from "vitest";
import { ratingReward } from "../ratingFormula";

describe("ratingReward", () => {
  const consensus = 7.9;

  it("should_return_20_when_value_equals_consensus", () => {
    expect(ratingReward(7.9, consensus)).toBe(20);
  });

  it("should_round_and_floor_at_zero", () => {
    expect(ratingReward(13, consensus)).toBe(0);
    expect(ratingReward(2.9, consensus)).toBe(0);
  });

  it("should_decrease_linearly_with_distance", () => {
    expect(ratingReward(8.9, consensus)).toBe(16);
    expect(ratingReward(6.9, consensus)).toBe(16);
  });
});
