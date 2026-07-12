# Changelog

## v0.4.0 - Design System Reconciliation

### Added
- Badge component with 7 theme-safe variants (default, primary, secondary, success, destructive, warning, outline)
- Textarea component matching Input styling conventions
- Select compound component using @base-ui/react/select (Select, SelectTrigger, SelectValue, SelectContent, SelectItem)
- Dialog compound component using @base-ui/react/dialog with focus trap, Escape, backdrop (Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter)
- Table compound component (Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableCaption)
- Alert shared component with 4 variants (error, success, info, warning)
- FormField shared component (FormField, FormFieldLabel, FormFieldError)
- EmptyState shared component with icon, title, description, action
- ConfirmDialog moved from clients/ to shared/ for cross-feature reuse
- Toast notifications on client create, edit, and delete actions
- Client names in list table are now clickable links to detail page

### Changed
- Design docs (01_DESIGN_BIBLE.md, 02_COMPONENT_SYSTEM.md, 07_UI_INVENTORY.md) updated to match actual @base-ui/react conventions (rounded-lg, h-8, ring-1 ring-foreground/10)
- status-badge.tsx migrated to use Badge component
- confirm-dialog.tsx migrated to use Dialog compound component
- client-list.tsx migrated to use Table, EmptyState components
- client-form.tsx migrated to use Textarea, Select, FormField, Alert components
- client-detail.tsx migrated to use Alert, Dialog modals for Add/Edit (replacing inline content replacement), ConfirmDialog for Delete
- login-form.tsx migrated to use FormField, Alert components
- register-form.tsx migrated to use FormField, Alert components
- Add Client and Edit Client now open as Dialog modals instead of replacing page content
- Delete button shows loading state via disabled + text swap instead of full-screen overlay
- Removed unused exports: DialogTrigger, DialogClose, SelectItemText, SelectItemIndicator, TableFooter
- Replaced inline error divs with shared Alert component in login page and clients-page
- Replaced local Client type in client-list.tsx with ClientData from validations

### Fixed
- Select component runtime error (SelectPositionerContext missing) — SelectContent now internally wraps Portal > Positioner > Popup
- Dialog component runtime error (DialogPortalContext missing) — DialogContent now internally wraps Portal > Backdrop > Popup
- QuickActions Button nativeButton warning — conditional nativeButton based on render prop

## v0.3.0 - Clients

### Added
- Prisma schema: ClientStatus enum, Client model with soft delete
- Server actions: getClients, getClient, createClient, updateClient, deleteClient
- Client list page at /clients with search, status filter, empty state
- Client detail page at /clients/[clientId] with profile, edit, delete
- Client form component supporting create and edit modes
- Status badge component with color-coded variants
- Confirm dialog component with keyboard dismissal and ARIA attributes
- Sidebar navigation "Clients" link with active state for nested routes
- Dashboard quick action "New Client" linked to /clients

### Changed
- Consolidated ClientData type into lib/validations/client.ts

## v0.2.0 - Authentication

### Added
- Auth.js v5 with GitHub OAuth and Credentials providers
- Prisma schema (User, Account, Session, VerificationToken)
- Login page with GitHub button and email/password form
- Register page with name/email/password form
- Route protection via proxy.ts
- SessionProvider integration
- UserMenu connected to real session data
- Zod validation schemas for auth forms
- Server actions for authenticate, register, signIn, signOut

### Changed
- UserMenu now uses useSession() instead of hardcoded data
- Root layout wrapped with AuthProvider

## v0.1.0 - Foundation

### Added
- Next.js 16 + TypeScript foundation
- shadcn/ui design system
- Dashboard shell
- Theme support
- Shared component library
- AI development workflow
- Architecture documentation
- Project standards
- Cleanup workflow

