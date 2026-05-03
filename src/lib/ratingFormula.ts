/**
 * Playground reward: peaks at 20 when value matches consensus, falls off linearly.
 */
export function ratingReward(value: number, consensus: number): number {
  return Math.max(0, Math.round(20 - Math.abs(value - consensus) * 4));
}
