const REF_COOKIE = "fs_ref";
const MAX_AGE_DAYS = 30;

/** Parse a single `document.cookie` value (testable without JSDOM). */
export function parseCookieValue(cookieHeader: string, name: string): string | null {
  const match = cookieHeader.match(
    new RegExp(`(?:^|; )${encodeURIComponent(name)}=([^;]*)`),
  );
  return match ? decodeURIComponent(match[1]) : null;
}

export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  return parseCookieValue(document.cookie, name);
}

export function setCookie(
  name: string,
  value: string,
  maxAgeDays: number,
  options?: { secure?: boolean },
): void {
  if (typeof document === "undefined") return;
  const secure =
    options?.secure ?? (typeof window !== "undefined" && window.location?.protocol === "https:");
  const maxAge = maxAgeDays * 24 * 60 * 60;
  document.cookie = [
    `${encodeURIComponent(name)}=${encodeURIComponent(value)}`,
    `Max-Age=${maxAge}`,
    "Path=/",
    "SameSite=Lax",
    secure ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");
}

export function getReferralCookie(): string | null {
  return getCookie(REF_COOKIE);
}

export function setReferralCookie(code: string): void {
  setCookie(REF_COOKIE, code.trim(), MAX_AGE_DAYS);
}
