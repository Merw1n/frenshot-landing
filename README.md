# Frenshot landing

Marketing / waitlist site for [Frenshot](https://github.com/) — Next.js 15, App Router, Tailwind v4, **next-intl** (`/` English default, **`/ru`** Russian).

The waitlist form calls the backend when **`WAITLIST_API_URL`** is set (e.g. `http://localhost:3001`); otherwise it uses a short **mock** success response for local UI work.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start    # production server on :3000
npm test         # Vitest (schema + rating helper)
npm run lint
```

## Env

Copy `.env.example` to `.env.local` and adjust.

- **`NEXT_PUBLIC_SITE_URL`** — canonical site URL for Open Graph metadata (e.g. `https://frenshot.com`).
- **`WAITLIST_API_URL`** — base URL of **frenshot_be** (no trailing slash), e.g. `http://localhost:3001`. The server action POSTs to `{WAITLIST_API_URL}/waitlist`. If unset, submissions use the built-in mock.

On the backend, add the landing origin to **`FRONTEND_URL`** (comma-separated) in production so CORS allows the browser if you later call the API from the client. Server Actions use server-side `fetch` and do not need CORS.
