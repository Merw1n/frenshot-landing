/** Mirrors backend tier logic for waitlist position. */
export type WaitlistTierCode = "GENESIS" | "FOUNDING" | "STANDARD";

export function tierForPosition(position: number): WaitlistTierCode {
  if (position <= 100) return "GENESIS";
  if (position <= 1000) return "FOUNDING";
  return "STANDARD";
}

/** Spots until Genesis tier closes (for UX hints; not authoritative). */
export function foundingSpotsRemaining(position: number): number {
  return Math.max(0, 1000 - position);
}
