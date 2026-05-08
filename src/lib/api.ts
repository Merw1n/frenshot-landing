/**
 * Typed fetch wrapper for server-side calls (timeouts, JSON parse).
 */
export async function apiFetchJson<T>(
  input: RequestInfo,
  init?: RequestInit & { timeoutMs?: number },
): Promise<T> {
  const { timeoutMs = 20_000, signal, ...rest } = init ?? {};
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(input, {
      ...rest,
      signal: signal ?? controller.signal,
    });
    const text = await res.text();
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${text.slice(0, 200)}`);
    }
    return JSON.parse(text) as T;
  } finally {
    clearTimeout(t);
  }
}
