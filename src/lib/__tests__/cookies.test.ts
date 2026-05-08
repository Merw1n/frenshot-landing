import { describe, expect, it } from "vitest";
import { parseCookieValue } from "@/lib/cookies";

describe("parseCookieValue", () => {
  it("should_read_value_from_cookie_header", () => {
    const h = "fs_ref=ABC123; Path=/";
    expect(parseCookieValue(h, "fs_ref")).toBe("ABC123");
  });

  it("should_return_null_when_missing", () => {
    expect(parseCookieValue("other=1", "fs_ref")).toBeNull();
  });

  it("should_support_encoded_names_and_values", () => {
    const h = "my%20key=hello%20world";
    expect(parseCookieValue(h, "my key")).toBe("hello world");
  });
});
