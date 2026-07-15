# Feature Specification

Version: v0.15.0
Status: Approved

---

# Files + Cloudinary Storage

---

# Objective

Replace all base64 data URL storage (Knowledge Base attachments, User avatars) with Cloudinary object storage, and add a global Files manager where users can upload, browse, search, and delete their images and documents.

Currently all images are stored as base64 strings in PostgreSQL, which bloats the DB by ~33%, makes backups slow, and prevents CDN caching.

---

# Prerequisites

## Cloudinary Setup

Required for Free Cloudinary accounts:

Settings → Security

Allow delivery of PDF and ZIP files

Without this:

- PDF uploads succeed
- Assets appear in Media Library
- All PDF URLs return HTTP 401
- Preview and download both fail

Images continue to work, making the issue appear like an application bug.

---

# User Story

As an agency user, I want to upload images and documents to Cloudinary so that my files are served via CDN, don't bloat the database, and can be reused across projects, articles, and my profile.

---

# Business Value

- DB size reduction (base64 = 33% overhead removed)
- CDN-delivered assets (faster page loads)
- Reusable file library (upload once, use everywhere)
- Foundation for future AI features (file context, etc.)

---

# Functional Requirements

- FR1: Cloudinary integration for all file uploads (server-side, no client SDK)
- FR2: Global Files page at `/files` with grid/list view
- FR3: Upload images (jpg, png, gif, webp, svg) and documents (pdf, doc, txt, csv)
- FR4: Max 50MB per file
- FR5: Search files by name
- FR6: Filter by type (images / documents / all)
- FR7: Delete file from Cloudinary + DB
- FR8: Migrate existing KB attachments from base64 to Cloudinary URLs
- FR9: Migrate User avatar from base64 to Cloudinary URL
- FR10: KB attachment upload uses Cloudinary (replace base64)
- FR11: Avatar upload uses Cloudinary (replace base64)
- FR12: Shared upload utility used by KB, Avatar, and Files modules

---

# Non-Functional Requirements

Performance: Files served from Cloudinary CDN, not DB
Security: Server-side uploads only (API secret never exposed to client)
Accessibility: Alt text on all image previews, keyboard navigation in file grid
Responsiveness: 1-2-3 column grid (mobile to desktop)
Scalability: Cloudinary handles storage/cdn, DB only stores metadata

---

# Technical Requirements

Database:
- New `File` model (id, name, url, publicId, type, size, folder, userId, createdAt, deletedAt)
- Alter `User.image` column: no schema change, just data migration (base64 → URL)
- Alter `KnowledgeBase.attachments` JSON: migrate data URLs → Cloudinary URLs

Server Actions:
- `src/lib/upload/cloudinary.ts` — shared upload/delete utilities
- `src/lib/files/actions.ts` — File CRUD server actions
- Update `src/lib/knowledge-base/actions.ts` — attachment upload via Cloudinary
- Update `src/lib/user-profile/actions.ts` — avatar upload via Cloudinary

External Services:
- Cloudinary API (cloud_name: dszvergc3, api_key: 531813778271598)
- API secret stored in env only

Packages:
- `cloudinary` (server SDK for upload/delete)

---

# UI Requirements

Pages:
- `/files` — Global file manager

Components:
- `FileUploadZone` — Drag-and-drop + click-to-upload zone
- `FileCard` — Grid card showing preview/icon, name, size, date
- `FileGrid` — Responsive grid of FileCards
- `FilePreview` — Slide-over or modal for full image/doc preview
- `FileTypeFilter` — Filter chips (All / Images / Documents)
- `UploadProgress` — Upload state indicator

Modals:
- File preview modal (full-size image or PDF embed)
- Delete confirmation dialog

Empty States:
- "No files yet" with upload prompt
- "No results" when search/filter yields nothing

Loading States:
- Skeleton grid while fetching
- Upload progress indicator

Responsive: 1 col (mobile) → 2 col (tablet) → 3-4 col (desktop)

---

# Database Changes

New Tables:
```prisma
model File {
  id        String   @id @default(cuid())
  name      String
  url       String   // Cloudinary URL
  publicId  String   // Cloudinary public_id for deletion
  type      String   // "image" | "document"
  mimeType  String   // "image/jpeg", "application/pdf", etc.
  size      Int      // bytes
  folder    String   @default("general") // "avatar" | "knowledge-base" | "general"
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  createdAt DateTime @default(now())
  deletedAt DateTime?
}
```

Modified Tables:
- None (User.image and KB.attachments stay as-is, just data migrated)

---

# API / Server Actions

Shared:
- `uploadToCloudinary(file: Buffer, folder: string, filename: string): Promise<{url, publicId}>`
- `deleteFromCloudinary(publicId: string): Promise<void>`

File Actions:
- `getFiles(search?, type?, page?)` — List user's files with search/filter
- `uploadFile(formData)` — Upload file to Cloudinary, save metadata to DB
- `deleteFile(id)` — Delete from Cloudinary + DB
- `getFile(id)` — Get single file metadata

Knowledge Base Updates:
- `uploadKBAttachment(formData)` → upload to Cloudinary, return URL
- `createKnowledgeBaseItem` / `updateKnowledgeBaseItem` — attachments stored as `[{url, name, size, publicId}]` (base64 removed)

User Profile Updates:
- `updateUserProfile({ image })` — image is now Cloudinary URL, not base64

Migration Actions:
- `migrateExistingAttachments()` — one-time: upload existing base64 to Cloudinary, update DB records
- `migrateExistingAvatars()` — one-time: upload existing base64 avatars to Cloudinary

---

# Validation

```ts
// src/lib/validations/files.ts
import { z } from "zod/v4"

export const MAX_FILE_SIZE = 50 * 1024 * 1024 // 50MB

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg", "image/png", "image/gif", "image/webp", "image/svg+xml",
] as const

export const ALLOWED_DOCUMENT_TYPES = [
  "application/pdf", "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain", "text/csv",
] as const

export const ALLOWED_FILE_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_DOCUMENT_TYPES] as const

export const uploadFileSchema = z.object({
  name: z.string().min(1).max(255),
  type: z.enum(["image", "document"]),
  mimeType: z.enum(ALLOWED_FILE_TYPES),
  size: z.number().max(MAX_FILE_SIZE),
})

export const fileFilterSchema = z.object({
  search: z.string().optional(),
  type: z.enum(["image", "document"]).optional(),
})
```

---

# Authorization

- Only authenticated users can upload/view/delete their own files
- Each file is scoped to userId
- No cross-user file access

---

# Acceptance Criteria

- [ ] Cloudinary upload works server-side (no API secret in client bundle)
- [ ] `/files` page shows all uploaded files in responsive grid
- [ ] Upload via drag-and-drop or click
- [ ] Files filterable by type (images/documents)
- [ ] Files searchable by name
- [ ] Delete removes from both Cloudinary and DB
- [ ] KB attachments upload to Cloudinary (no more base64 in new uploads)
- [ ] User avatar uploads to Cloudinary
- [ ] Existing base64 data migrated to Cloudinary URLs
- [ ] Build passes, lint clean
- [ ] No secrets in client bundle or git history
