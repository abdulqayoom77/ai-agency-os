# AI Agency OS Tech Stack

## Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui

## Backend

- Next.js Server Actions
- Prisma ORM
- PostgreSQL (Neon)

## Authentication

- Auth.js v5

## Storage

- Cloudinary (CDN + object storage)

> **Free accounts:** Enable "Allow delivery of PDF and ZIP files" in Settings → Security. Without this, PDF uploads succeed but all PDF URLs return HTTP 401. See `context/features/files/files.md` for details.

## Email

- Resend

## Rate Limiting

- Upstash Redis

## Testing

- Vitest
- Playwright MCP

## AI

- OpenCode
- OpenRouter (Future)

## Deployment

- Vercel