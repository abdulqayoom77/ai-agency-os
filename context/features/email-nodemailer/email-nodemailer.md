# Feature Specification

Version: 1.0
Status: Draft

---

# Email Delivery — Replace Resend with Nodemailer

---

# Objective

Replace the Resend email service with Nodemailer + SMTP. Resend is paid and has a 100 emails/day free tier limit. Nodemailer is free, open-source, and works with any SMTP server (Gmail, Outlook, SendGrid free tier, Mailtrap, etc.).

---

# User Story

As a developer,

I want to send email verification and password reset emails using a free SMTP-based solution,

so that I don't depend on a paid service for core auth functionality.

---

# Business Value

- Eliminates monthly Resend subscription cost
- Works with any SMTP provider (Gmail, Outlook, Brevo, Mailgun free tier)
- No daily sending limits beyond what the SMTP provider allows
- Same functionality, lower operational cost

---

# Functional Requirements

- Replace `Resend` import in `src/lib/email/client.ts` with `nodemailer`
- Create SMTP transporter using environment variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`)
- Keep same `sendEmail()` function signature — all existing call sites work unchanged
- Keep existing email templates (`passwordResetEmail`, `emailVerificationEmail`)
- Keep same token system (Prisma `PasswordResetToken`, `EmailVerificationToken`)
- Development mode: log emails to console instead of sending (same behavior as current Resend skip)

---

# Non-Functional Requirements

Performance
- Emails send in < 2 seconds on average
- No blocking of user action (fire-and-forget with success response)

Security
- SMTP credentials stored in `.env` only, never in code
- TLS/SSL enforced for production SMTP connections
- Token expiry remains 1 hour

Accessibility
- No UI changes — existing pages unchanged

Responsiveness
- No UI changes

Scalability
- Nodemailer supports connection pooling for high throughput

---

# Technical Requirements

Database
- No schema changes — existing `PasswordResetToken` and `EmailVerificationToken` tables unchanged
- No migration required

Server Actions
- No changes to `src/lib/auth/actions.ts` — `sendEmail()` call signature stays the same

Dependencies
- Install `nodemailer` (npm package)
- Install `@types/nodemailer` (TypeScript types)
- Remove `resend` from `package.json`

External Services
- SMTP server (user configures via env vars)

---

# Environment Variables

New variables to add to `.env`:

```
# SMTP Configuration (Nodemailer)
# Get SMTP credentials from your email provider:
#   - Gmail: Use App Password (https://myaccount.google.com/apppasswords)
#   - Outlook: SMTP server is smtp.office365.com, port 587
#   - SendGrid: smtp.sendgrid.net, port 587 (free tier: 100/day)
#   - Brevo (Sendinblue): smtp-relay.brevo.com, port 587
#   - Mailtrap (testing): sandbox.smtp.mailtrap.io, port 587
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
SMTP_FROM="AI Agency OS <noreply@yourdomain.com>"
```

Remove from `.env`:
```
# RESEND_API_KEY=  (delete this line)
```

---

# Validation

- Zod schemas unchanged — no new forms
- Existing validation schemas in `src/lib/validations/auth.ts` untouched

---

# Authorization

Who can:
- Create: Any registered user (triggers verification email)
- Read: N/A
- Update: N/A
- Delete: N/A

Rate limiting
- Existing rate limiting on `/api/auth/register` and `/api/auth/forgot-password` unchanged

---

# Testing Plan

Manual
1. Register new user → verification email arrives via SMTP
2. Click verification link → email verified
3. Request password reset → reset email arrives via SMTP
4. Click reset link → reset password works
5. Resend verification email → second email arrives
6. Dev mode: emails logged to console (no actual sending)

Playwright
- N/A for this feature (email sending is server-side only)

---

# Acceptance Criteria

- [ ] `nodemailer` installed, `resend` removed from `package.json`
- [ ] `src/lib/email/client.ts` uses Nodemailer transporter
- [ ] `sendEmail()` function signature unchanged
- [ ] All existing call sites in `src/lib/auth/actions.ts` work without changes
- [ ] Environment variables documented with comments in `.env`
- [ ] Email templates (`src/lib/email/templates.ts`) unchanged
- [ ] Development mode logs emails to console
- [ ] Build passes (`npx next build`)
- [ ] Lint passes (`npm run lint`)
- [ ] Manual test: verification email sends
- [ ] Manual test: password reset email sends

---

# Risks

- Gmail may require App Password (not regular password) for SMTP
- Some SMTP providers block transactional emails on free tiers
- User must configure their own SMTP credentials

---

# Future Enhancements

- Email queue for high-volume sending
- Email delivery status tracking
- Custom email templates per brand
- Email scheduling

---

# Definition of Done

- Requirements complete
- Validation implemented
- Authorization verified
- Tests passing (manual)
- Documentation updated
- Ready for production
