import { describe, expect, it } from "vitest";
import { waitlistSchema } from "../waitlistSchema";

describe("waitlistSchema", () => {
  it("should_accept_email_only", () => {
    const r = waitlistSchema.safeParse({
      email: "a@b.co",
      handle: undefined,
    });
    expect(r.success).toBe(true);
  });

  it("should_reject_invalid_email", () => {
    const r = waitlistSchema.safeParse({ email: "nope", handle: undefined });
    expect(r.success).toBe(false);
  });

  it("should_accept_optional_handle_with_at_prefix", () => {
    const r = waitlistSchema.safeParse({
      email: "a@b.co",
      handle: "@user_1",
    });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.handle).toBe("user_1");
  });

  it("should_reject_handle_with_invalid_chars", () => {
    const r = waitlistSchema.safeParse({
      email: "a@b.co",
      handle: "bad-handle!",
    });
    expect(r.success).toBe(false);
  });
});
