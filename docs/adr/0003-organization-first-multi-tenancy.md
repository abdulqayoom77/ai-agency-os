# ADR-0003: Organization-First Multi-Tenancy

Status: Accepted
Date: 2026-07-17
Feature: Foundation (context/features/foundation/)

---

## Context

ContextOS is launching as a single-user MVP but must support multi-user workspaces, roles, and permissions in V2+. The database schema must:

1. Support organization-scoped data from day one
2. Allow future addition of team collaboration without schema migration
3. Enable organization-level AI context and access control
4. Support organization-level billing and settings

---

## Decision

### 1. Organization as Root Entity

Every workspace belongs to an Organization. Every business entity is scoped by `organizationId`.

**Schema Addition:**

```prisma
model Organization {
  id          String       @id @default(cuid())
  name        String
  slug        String       @unique
  plan        Plan         @default(FREE)
  settings    Json?
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt
  memberships Membership[]
  clients     Client[]
  projects    Project[]
  // ... other entities
}

model Membership {
  id             String       @id @default(cuid())
  userId         String
  organizationId String
  role           Role         @default(MEMBER)
  createdAt      DateTime     @default(now())
  user           User         @relation(fields: [userId], references: [id])
  organization   Organization @relation(fields: [organizationId], references: [id])
  
  @@unique([userId, organizationId])
}

enum Role {
  OWNER
  ADMIN
  MEMBER
  VIEWER
}
```

### 2. Default Organization on Signup

Every new user automatically gets one Organization:

```typescript
// On signup
const org = await prisma.organization.create({
  data: {
    name: `${user.name}'s Workspace`,
    slug: generateSlug(user.name),
    memberships: {
      create: {
        userId: user.id,
        role: 'OWNER'
      }
    }
  }
})
```

**User experience:** Single-user mode — user never sees "Organization" in V1. The org exists in the background.

### 3. Entity Scoping

All business entities include `organizationId`:

```prisma
model Client {
  id             String       @id @default(cuid())
  organizationId String
  name           String
  // ...
  organization   Organization @relation(fields: [organizationId], references: [id])
  
  @@index([organizationId])
}

model Project {
  id             String       @id @default(cuid())
  organizationId String
  name           String
  // ...
  organization   Organization @relation(fields: [organizationId], references: [id])
  
  @@index([organizationId])
}
```

### 4. AI Context Scoping

AI operates within organization context:

```typescript
// AI context engine
const context = await assembleContext({
  organizationId: session.organizationId,
  projectId: currentProjectId,
  // AI never accesses data outside the organization
})
```

### 5. Query Scoping

All database queries are scoped by organization:

```typescript
// Always filter by organizationId
const clients = await prisma.client.findMany({
  where: { organizationId: session.organizationId }
})
```

---

## Consequences

### Positive

- No schema migration needed for V2 team features
- AI context is naturally organization-scoped
- Billing, settings, and permissions are organization-level
- Data isolation by design (can't accidentally access other orgs)

### Negative

- Every query must include `organizationId` (enforced by convention)
- MVP has single org per user (slight overhead for no immediate benefit)
- Adds `organizationId` foreign key to all models

### Neutral

- V1 users never see "Organization" — it's invisible infrastructure
- V2 will add org switching, invitations, and role management
- Audit logs, billing, and enterprise features are naturally organization-scoped

---

## References

- Prisma schema: `prisma/schema.prisma`
- Product requirements: `docs/product-requirements.md`
- Vision: `docs/vision.md`
