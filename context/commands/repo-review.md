# Repository Review

Perform a complete repository review.

Review the repository against the project standards, architecture, and design system.

## Checklist

### 1. Project Structure
- Verify the folder structure matches `context/standards/project-structure.md`.
- Report any unexpected folders or files.
- Report any empty directories that should be removed.

### 2. Placeholder Files
Find:
- Temporary pages
- Dummy components
- Placeholder code
- Unused example files

### 3. TODO Audit
Search for:
- TODO
- FIXME
- HACK
- XXX
- console.log
- console.warn
- console.error

### 4. Dead Code Audit
Identify:
- Unused components
- Unused hooks
- Unused utilities
- Unused exports
- Unused types
- Unused config values

Ignore unused shadcn/ui exports unless they were modified by this project.

### 5. Duplicate Code
Identify:
- Duplicate components
- Duplicate business logic
- Duplicate utilities
- Components that should be moved into `shared/`

Only report meaningful duplication.

### 6. Architecture Review
Verify:
- Components follow architecture.md
- Business logic is in the correct layer
- Server/Client component usage is appropriate
- No violations of project standards

### 7. Design System Compliance (if UI changed)
Verify:
- Colors use CSS variables or Tailwind classes (no hardcoded hex)
- Premium-* components used where applicable
- Design tokens followed
- Dark mode supported
- Empty/loading/error states present

### 8. File Size
Report files over 300 lines.

### 9. Quality Checks
Confirm:

- `npm run lint` passes
- `npm run build` passes

(Ask the user to run them if results are unavailable.)

## Output Format

Return:

### Critical Issues
Issues that should be fixed before completion.

### Recommended Improvements
Non-blocking improvements.

### Passed Checks
Everything that meets project standards.

Do not modify code.

Only produce the review report.
