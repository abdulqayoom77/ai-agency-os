# Feature Specification

Version: 1.0
Status: Draft

---

# User Profile

---

# Objective

Users currently have no way to view or edit their profile, change their password, or manage their account from within the dashboard. The User Menu in the sidebar has a Settings icon that links nowhere.

This feature adds a `/dashboard/settings` page where users can update their name, email, avatar, change their password, and delete their account.

---

# User Story

As a logged-in user

I want to view and edit my profile, change my password, and manage my account

So that I can keep my information up to date and control my account

---

# Business Value

- Completes the auth lifecycle (register → verify → use → manage → delete)
- Reduces support burden — users self-serve profile changes
- Required before Team Management (roles, invites depend on user profile)
- Avatar personalization improves workspace feel

---

# Functional Requirements

- View current profile (name, email, avatar, role, join date)
- Edit name and email
- Upload/change avatar (image file → stored as data URL or remote URL)
- Change password (requires current password verification)
- Delete account (requires password confirmation, cascading soft-delete)
- Email change triggers re-verification
- UserMenu Settings icon navigates to profile page

---

# Non-Functional Requirements

Performance

- Avatar upload max 2MB, client-side resize to 256x256 before storage
- No external image service required (base64 data URL for v1)

Security

- Password change requires current password
- Account deletion requires password confirmation
- Email change requires re-verification (existing flow)
- Only the user can edit their own profile

Accessibility

- WCAG AA contrast on all form fields
- Keyboard navigable forms
- Focus management on save

Responsiveness

- Single column on mobile, two-column on desktop (avatar + form)
- Stacked sections on mobile

---

# Technical Requirements

Database

- User model already has: name, email, image, password, role, emailVerified, createdAt, updatedAt
- No schema changes needed — `image` field stores avatar URL/data URL

Server Actions

- `getUserProfile()` — fetch current user profile
- `updateUserProfile({ name, email, image })` — update name/email/avatar
- `changePassword({ currentPassword, newPassword })` — verify current, hash new, update
- `deleteAccount({ password })` — verify password, soft-delete user and all data

Validation

- `updateProfileSchema`: name (min 2), email (valid email), image (optional string)
- `changePasswordSchema`: currentPassword (min 8), newPassword (min 8, different from current)
- `deleteAccountSchema`: password (min 8)

Authorization

- All actions require authenticated session
- All actions verify password against DB before sensitive operations
- User can only edit their own profile

Routing

- `/dashboard/settings` — profile page (redirects to `/login` if unauthenticated)

State Management

- Server actions with `useActionState` for forms
- Session refresh after profile update (via `updateSession()` from next-auth)

External Services

- None for v1 (avatar stored as data URL in DB)

---

# UI Requirements

Pages

- `/dashboard/settings` — Settings page with three sections:
  1. Profile (avatar, name, email)
  2. Change Password
  3. Danger Zone (delete account)

Components

- `ProfileForm` — avatar upload with preview, name input, email input, save button
- `PasswordForm` — current password, new password, confirm password, save button
- `DeleteAccountForm` — password input, delete button with confirm dialog
- `AvatarUpload` — clickable avatar with camera icon overlay, file input, preview

Dialogs

- ConfirmDialog for account deletion (existing shared component)

Empty States

- N/A (user always has a profile)

Loading States

- Skeleton on initial page load
- Button loading states on form submit

Error States

- Inline validation errors on form fields
- Toast on server action failure

Toasts

- "Profile updated" on success
- "Password changed" on success
- "Account deleted" — redirects to `/login`

Responsive behavior

- Two-column layout on desktop (avatar left, forms right)
- Single column on mobile

---

# Database Changes

New Tables — None

Modified Tables — None

Indexes — None

Relationships — None

Migrations Required? — No

---

# API / Server Actions

getUserProfile()

- Fetches current user from session
- Returns: { id, name, email, image, role, emailVerified, createdAt }

updateUserProfile({ name, email, image? })

- Validates input
- If email changed: sets emailVerified = null, sends verification email
- Updates user record
- Returns: { success, error? }

changePassword({ currentPassword, newPassword })

- Verifies current password with bcrypt
- Hashes new password
- Updates password in DB
- Invalidates all existing sessions except current
- Returns: { success, error? }

deleteAccount({ password })

- Verifies password with bcrypt
- Soft-deletes user (sets deletedAt)
- Cascades: all user data (clients, projects, tasks, notes) soft-deleted
- Signs out user
- Returns: { success, error? }

---

# Validation

Zod Schemas

- updateProfileSchema: { name: string min 2, email: string email, image?: string }
- changePasswordSchema: { currentPassword: string min 8, newPassword: string min 8 }
- deleteAccountSchema: { password: string min 8 }

Validation Rules

- Name must be at least 2 characters
- Email must be valid format
- New password must be at least 8 characters
- New password must differ from current (server-side check)

---

# Authorization

Who can:

Create — N/A (profile exists at registration)

Read — Owner only (getAuthenticatedUserId + verify ownership)

Update — Owner only (password verified for sensitive ops)

Delete — Owner only (password required)

---

# Testing Plan

Manual

- Update name → verify changes persist
- Upload avatar → verify display in sidebar
- Change email → verify re-verification required
- Change password → verify old password stops working
- Delete account → verify redirect to login, data inaccessible

Vitest

- Schema validation tests for all 3 Zod schemas
- Server action tests: updateProfile, changePassword, deleteAccount

Playwright

- Full profile flow: login → settings → update name → verify sidebar updates
- Password change flow: login → settings → change password → logout → login with new password
- Account deletion flow: login → settings → delete → verify redirected to login

---

# Acceptance Criteria

- [ ] `/dashboard/settings` page renders with profile form
- [ ] User can update name and see changes reflected in sidebar
- [ ] User can upload avatar and see it in sidebar and settings
- [ ] User can change password after verifying current password
- [ ] Wrong current password shows error
- [ ] Email change triggers re-verification flow
- [ ] User can delete account with password confirmation
- [ ] Deleted account redirects to login
- [ ] Settings icon in UserMenu navigates to `/dashboard/settings`
- [ ] All forms have loading states and error handling
- [ ] Responsive on mobile (375px) and desktop (2560px)
- [ ] TypeScript zero errors, lint passes, build passes

---

# Risks

- Storing avatars as base64 data URLs in the DB can bloat the database — acceptable for v1, migrate to S3/cloud storage later
- Email change re-verification may confuse users who don't receive the email
- Session invalidation after password change needs careful handling to avoid logout loops

---

# Future Enhancements

- Avatar upload to S3/cloud storage (replace base64)
- Two-factor authentication (2FA)
- Session management (view/revoke active sessions)
- Notification preferences
- Connected accounts management (GitHub, Google)

---

# Definition of Done

- Requirements complete
- UI reviewed
- Validation implemented
- Authorization verified
- Tests passing
- Documentation updated
- Ready for production
