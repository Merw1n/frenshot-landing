import { describe, expect, it } from "vitest";
import {
  waitlistIssueMessages,
  waitlistSchema,
} from "../waitlistSchema";

describe("waitlistSchema", () => {
  it("should_accept_email_only", () => {
    const r = waitlistSchema.safeParse({
      email: "a@b.co",
      handle: undefined,
    });
    expect(r.success).toBe(true);
  });

  it("should_reject_invalid_email_with_invalidEmail_code", () => {
    const r = waitlistSchema.safeParse({ email: "nope", handle: undefined });
    expect(r.success).toBe(false);
    if (!r.success) {
      const msg = r.error.issues.find((i) => i.path.includes("email"))?.message;
      expect(msg).toBe(waitlistIssueMessages.invalidEmail);
    }
  });

  it("should_reject_empty_email_with_emailRequired_code", () => {
    const r = waitlistSchema.safeParse({ email: "", handle: undefined });
    expect(r.success).toBe(false);
    if (!r.success) {
      const msg = r.error.issues.find((i) => i.path.includes("email"))?.message;
      expect(msg).toBe(waitlistIssueMessages.emailRequired);
    }
  });

  it("should_accept_optional_handle_with_at_prefix", () => {
    const r = waitlistSchema.safeParse({
      email: "a@b.co",
      handle: "@user_1",
    });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.handle).toBe("user_1");
  });

  it("should_reject_handle_with_invalid_chars_via_handleInvalidChars_code", () => {
    const r = waitlistSchema.safeParse({
      email: "a@b.co",
      handle: "bad-handle!",
    });
    expect(r.success).toBe(false);
    if (!r.success) {
      const msg = r.error.issues.find((i) => i.path.includes("handle"))?.message;
      expect(msg).toBe(waitlistIssueMessages.handleInvalidChars);
    }
  });
});
