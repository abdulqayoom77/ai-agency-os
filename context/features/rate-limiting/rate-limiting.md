# Feature Specification

Version: 1.0
Status: Draft

---

# Rate Limiting

---

# Objective

The application currently has no rate limiting on any endpoint. Auth endpoints (login, register, forgot-password) and server actions are vulnerable to brute-force attacks, credential stuffing, and abuse.

This feature adds database-backed rate limiting to protect critical endpoints without requiring external infrastructure (Redis, etc.).

---

# User Story

As a platform owner

I want automated protection against abuse and brute-force attacks

So that the platform remains available and secure for all users

---

# Business Value

- Prevents credential stuffing and brute-force attacks on login
- Protects against spam/abuse of password reset and email verification flows
- Prevents server action abuse (mass create/delete operations)
- Required for production readiness and security audit compliance
- Reduces infrastructure costs vs. external rate-limiting services

---

# Functional Requirements

- Rate limit auth endpoints: login, register, forgot-password, reset-password, verify-email resend
- Rate limit all server actions (write operations)
- Return clear HTTP 429 responses with retry-after header
- Rate limit per IP address for unauthenticated endpoints
- Rate limit per user ID for authenticated server actions
- Configurable limits per endpoint category
- Automatic cleanup of expired rate limit entries

---

# Non-Functional Requirements

Performance

- Rate limit checks must add <5ms latency per request
- Database queries use indexed lookups only
- Expired entries cleaned up periodically (not on every request)

Security

- IP extraction must handle proxy headers (X-Forwarded-For)
- Rate limit bypass via header spoofing is not possible
- Limits are per-endendpoint, not global

Scalability

- Database-backed limits work across multiple server instances
- No in-memory state that doesn't transfer between instances

---

# Technical Requirements

Database

- New `RateLimit` model: id, key (unique composite index), count, windowStart, expiresAt
- Composite index on (key, windowStart) for fast lookups
- TTL-based expiry — entries auto-expire and are cleaned up

Server Actions

None — rate limiting is enforced at the proxy/middleware level, not in server actions.

Middleware

- `checkRateLimit(key, limit, windowMs)` — core rate limiting function
- Applied in `proxy.ts` for auth endpoints
- Applied via `withRateLimit()` wrapper for server actions

External Services

- None — fully database-backed

---

# Rate Limit Configuration

Auth Endpoints (per IP)

| Endpoint | Limit | Window |
|---|---|---|
| POST /login | 5 attempts | 15 minutes |
| POST /register | 3 attempts | 1 hour |
| POST /forgot-password | 3 attempts | 15 minutes |
| POST /reset-password | 5 attempts | 15 minutes |
| POST /verify-email/resend | 3 attempts | 15 minutes |

Server Actions (per user)

| Action Type | Limit | Window |
|---|---|---|
| Create (any resource) | 30 | 1 minute |
| Update (any resource) | 60 | 1 minute |
| Delete (any resource) | 10 | 1 minute |

---

# UI Requirements

Error Handling

- HTTP 429 status with JSON error body: `{ error: "Too many requests. Please try again later.", retryAfter: <seconds> }`
- Client-side toast: "Too many requests. Please wait X minutes before trying again."
- Auth forms show inline error message instead of submitting

Responsive behavior

- N/A (backend only)

---

# Database Changes

New Tables

- `RateLimit` — id, key, count, windowStart, expiresAt

Modified Tables

- None

Indexes

- `@@unique([key, windowStart])` — prevents race conditions on increment
- Index on `expiresAt` — enables efficient cleanup

Migrations Required? — Yes

---

# Validation

- Rate limit key format validated: `{endpoint}:{identifier}`
- Window sizes validated against minimums (prevent misconfiguration)

---

# Authorization

- Rate limit checks happen before auth verification
- Unauthenticated requests limited by IP
- Authenticated requests limited by user ID
- Admin users are NOT exempt from rate limits

---

# Testing Plan

Manual

- Login 6 times with wrong password → 6th attempt returns 429
- Register 4 times rapidly → 4th attempt returns 429
- Forgot password 4 times → 4th attempt returns 429
- Create 31 clients in 1 minute → 31st returns 429

Vitest

- `checkRateLimit` function: within limit, at limit, over limit, expired window
- Key generation: auth endpoints use IP, server actions use user ID
- Cleanup: expired entries removed

Playwright

- Login form shows rate limit error after 5 failed attempts
- Registration form shows rate limit error after 3 rapid submissions

---

# Acceptance Criteria

- [ ] Login limited to 5 attempts per 15 minutes per IP
- [ ] Register limited to 3 attempts per hour per IP
- [ ] Forgot password limited to 3 attempts per 15 minutes per IP
- [ ] Reset password limited to 5 attempts per 15 minutes per IP
- [ ] Verify email resend limited to 3 attempts per 15 minutes per IP
- [ ] Server action creates limited to 30 per minute per user
- [ ] Server action updates limited to 60 per minute per user
- [ ] Server action deletes limited to 10 per minute per user
- [ ] 429 responses include retryAfter header
- [ ] Client shows user-friendly rate limit error toast
- [ ] Auth forms show inline rate limit error
- [ ] Expired rate limit entries cleaned up automatically
- [ ] TypeScript zero errors, lint passes, build passes

---

# Risks

- Database-backed rate limiting adds a query on every request — mitigated by composite index and short TTL
- Race conditions on concurrent requests — mitigated by DB-level atomic increments
- Clock skew between instances — mitigated by using DB server time, not client time

---

# Future Enhancements

- Upstash Redis for distributed rate limiting (lower latency)
- Per-tenant rate limits for multi-tenant mode
- Adaptive rate limiting based on user reputation
- **Rate limit dashboard for admins** — deferred to Super Admin feature (Phase 5)
- CAPTCHA integration after repeated failures

---

# Definition of Done

- Requirements complete
- UI reviewed
- Validation implemented
- Authorization verified
- Tests passing
- Documentation updated
- Ready for production
