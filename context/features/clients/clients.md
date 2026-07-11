# Feature Specification

Version: 1.3
Status: Complete

---

# Clients

---

# Objective

Implement a full Clients module for AI Agency OS, enabling users to create, view, edit, and delete client records. Clients are the foundational entity for Projects, Tasks, and Notes. This module provides a centralized place to manage all agency client relationships.

---

# User Story

As an agency owner using AI Agency OS,

I want to manage my clients with their contact details and company information,

So that I can organize my work, associate projects and tasks with specific clients, and maintain a clear overview of my business relationships.

---

# Business Value

Clients are the root entity in the agency workflow. Every Project belongs to a Client. Every Task belongs to a Project. Without a Clients module, there is no way to organize work by business relationship. This feature unblocks Projects (Phase 3) and enables client-scoped views across the entire application.

---

# Folder Structure

```
src/
├── app/(dashboard)/clients/
│   ├── page.tsx              # Client list
│   └── [clientId]/
│       └── page.tsx          # Client detail
├── components/clients/
│   ├── client-list.tsx       # Table/grid of clients
│   ├── client-card.tsx       # Single client card
│   ├── client-form.tsx       # Create/edit form
│   └── client-detail.tsx     # Client detail view
├── lib/clients/
│   └── actions.ts            # Server actions (CRUD)
└── lib/validations/
    └── client.ts             # Zod schemas + ClientStatus enum
```

Root:
```
prisma/schema.prisma          # Client model + ClientStatus enum added
```

---

# Enums

```typescript
export const ClientStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  LEAD: "LEAD",
} as const;

export type ClientStatus = (typeof ClientStatus)[keyof typeof ClientStatus];
```

---

# Implementation Phases

## Phase 1: Prisma Schema ✅

- Add `ClientStatus` enum to `prisma/schema.prisma`
- Add `Client` model with enum status field
- Add `clients` relation to `User` model
- Run `npx prisma migrate dev --name add-clients`
- Run `npx prisma generate`

## Phase 2: Server Actions

- Create `src/lib/clients/actions.ts` with `"use server"`
- Functions: `getClients`, `getClient`, `createClient`, `updateClient`, `deleteClient`
- All actions scoped to authenticated user via `auth()`
- Zod validation for create/update
- Soft delete: set `deletedAt` instead of removing records
- Queries filter `WHERE deletedAt IS NULL`

## Phase 3: Client List Page

- Create `/clients` route
- Table view with columns: Name, Email, Company, Status, Created
- Search by name/email/company
- Filter by status (Active, Inactive, Lead)
- Empty state when no clients
- "Add Client" button opens form

## Phase 4: Client Form

- Create/Edit form component
- Fields: name (required), email, phone, company, status, notes
- Client-side Zod validation using `ClientStatus` enum
- Server action on submit
- Success/error feedback (toast)

## Phase 5: Client Detail Page

- Create `/clients/[clientId]` route
- Display full client profile
- Edit and Delete actions (soft delete)
- Placeholder sections for Projects and Tasks (Phase 3 future)

## Phase 6: Navigation & Integration

- Add "Clients" to sidebar navigation (`config/navigation.ts`)
- Update dashboard quick actions to link to clients

## Phase 7: Polish & Verification

- Loading states
- Error handling
- Responsive design
- Lint and build verification

---

# Database Changes

```prisma
enum ClientStatus {
  ACTIVE
  INACTIVE
  LEAD
}

model Client {
  id        String       @id @default(cuid())
  name      String
  email     String?
  phone     String?
  company   String?
  status    ClientStatus @default(ACTIVE)
  notes     String?
  userId    String
  user      User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  deletedAt DateTime?
  createdAt DateTime     @default(now())
  updatedAt DateTime     @updatedAt

  @@unique([userId, email])
  @@index([userId])
  @@index([name])
  @@index([email])
  @@index([company])
  @@index([status])
}
```

Add to User model:
```prisma
clients Client[]
```

**Design decisions:**
- `ClientStatus` enum: uppercase values (ACTIVE, INACTIVE, LEAD) for consistency with Prisma conventions
- `@@unique([userId, email])`: prevents duplicate client emails per user
- `deletedAt`: soft delete for data recovery; queries filter `WHERE deletedAt IS NULL`
- Indexes on searchable fields: name, email, company, status
- No `@db.Text`: notes stored as regular String

---

# UI Requirements

## Client List (`/clients`)

- Page header: "Clients" with "Add Client" button
- Table with columns: Name, Email, Company, Status, Created
- Status badge colors: `ACTIVE` = green, `INACTIVE` = gray, `LEAD` = blue
- Empty state: "No clients yet" with CTA to add first client
- Search input filters name, email, company (client-side)

## Client Form (Modal/Slide-over)

- Name (required)
- Email (optional)
- Phone (optional)
- Company (optional)
- Status (dropdown: Active, Inactive, Lead)
- Notes (textarea, optional)
- Save / Cancel buttons

## Client Detail (`/clients/[clientId]`)

- Client name as page title
- Contact info card (email, phone, company)
- Status badge
- Notes section
- Edit / Delete buttons
- Placeholder: "Projects" section (Phase 3)

---

# Authorization

- All client data is scoped to the authenticated user
- Users can only read/write their own clients
- No shared clients between users (multi-tenant isolation)
- Server actions verify `session.user.id` matches `client.userId` before write operations
- URL-based access: `/clients/[clientId]` returns 404 if client doesn't belong to authenticated user
- Soft-deleted clients (`deletedAt IS NOT NULL`) are excluded from all queries

---

# Validation

| Field | Rules |
|-------|-------|
| name | Required, min 2 chars, max 100 chars |
| email | Optional, valid email format |
| phone | Optional, max 20 chars |
| company | Optional, max 100 chars |
| status | Required, one of `ClientStatus` enum values (ACTIVE, INACTIVE, LEAD) |
| notes | Optional, max 2000 chars |

---

# Acceptance Criteria

## Database (Phase 1) ✅

- [x] `ClientStatus` enum defined in Prisma schema with uppercase values: ACTIVE, INACTIVE, LEAD
- [x] `Client` model created with all specified fields
- [x] `Client.status` uses `ClientStatus` enum (not String)
- [x] `Client.status` defaults to ACTIVE
- [x] `Client.deletedAt` field added for soft deletes
- [x] `@@unique([userId, email])` compound constraint added
- [x] Indexes added: userId, name, email, company, status
- [x] `User.clients` relation added
- [x] Migration generated and applied (`20260711141206_add_clients`)
- [x] `prisma generate` produces updated client

## Server Actions

- [ ] `getClients()` returns only authenticated user's non-deleted clients
- [ ] `getClient(id)` returns single client, verifies ownership, excludes deleted
- [ ] `createClient(data)` validates with Zod, creates with authenticated user's ID
- [ ] `updateClient(id, data)` validates with Zod, verifies ownership before update
- [ ] `deleteClient(id)` sets `deletedAt` (soft delete), verifies ownership
- [ ] All actions return typed results (success/error)
- [ ] Duplicate email per user rejected (compound unique constraint)

## Client List (`/clients`)

- [ ] Page renders at `/clients` route
- [ ] Table displays Name, Email, Company, Status, Created columns
- [ ] Status column shows colored badge (green/gray/blue)
- [ ] Search input filters by name, email, company
- [ ] Empty state displays when no clients exist
- [ ] "Add Client" button opens client form

## Client Form

- [ ] Form fields: name, email, phone, company, status, notes
- [ ] Name field is required (min 2, max 100 chars)
- [ ] Status dropdown uses `ClientStatus` enum values
- [ ] Zod validation on submit
- [ ] Successful create shows toast and closes form
- [ ] Successful edit shows toast and updates list
- [ ] Validation errors display inline

## Client Detail (`/clients/[clientId]`)

- [ ] Page renders at `/clients/[clientId]` route
- [ ] Displays client name, email, phone, company, status, notes
- [ ] Edit button opens form pre-filled with client data
- [ ] Delete button shows confirmation dialog
- [ ] Delete sets `deletedAt` and redirects to list
- [ ] Shows 404 for non-existent, deleted, or unauthorized client

## Navigation

- [ ] "Clients" link appears in sidebar navigation
- [ ] Link navigates to `/clients`
- [ ] Active state highlights when on `/clients` or `/clients/[clientId]`

## Authorization

- [ ] Unauthenticated users redirected to `/login`
- [ ] `/clients/[clientId]` returns 404 for clients belonging to other users
- [ ] Server actions reject requests for clients not owned by authenticated user
- [ ] Soft-deleted clients excluded from all queries and URL access

## Quality

- [ ] `npm run lint` passes with 0 errors
- [ ] `npm run build` passes without errors
- [ ] No `any` types introduced
- [ ] Server components by default, `"use client"` only where needed
- [ ] All data scoped to authenticated user (multi-tenant isolation)

---

# Pending (Future)

- Client avatar/logo upload
- Client notes with rich text
- Client activity timeline
- Client communication log
- Client billing integration (Phase 5)

---

# Definition of Done

- All acceptance criteria satisfied
- UI reviewed
- Validation implemented with `ClientStatus` enum
- Lint passes
- Build passes
- Documentation updated
