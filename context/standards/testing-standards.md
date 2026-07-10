# AI Agency OS Testing Standards

Version: 1.0
Last Updated: 2026-07-11
Status: Active

---

# Purpose

Testing ensures every feature is reliable, maintainable, and production-ready.

Testing is not optional.

---

# Testing Philosophy

Every feature should be verified through multiple levels of testing.

Testing pyramid:

1. Manual Testing
2. Unit Testing
3. End-to-End Testing

---

# Manual Testing

Every feature must be manually verified before completion.

Verify:

- Happy path
- Validation
- Error handling
- Empty states
- Loading states
- Responsive layout

---

# Unit Testing

Framework:

Vitest

Focus on:

- Server Actions
- Utility functions
- Business logic

Avoid testing:

- Presentational components
- shadcn/ui components

---

# What Should Be Tested

Always test:

- Input validation
- Successful execution
- Error handling
- Authorization
- Edge cases

---

# End-to-End Testing

Framework:

Playwright MCP

Critical flows should be tested:

- Authentication
- CRUD operations
- Search
- Navigation
- Settings
- Collections
- Favorites

---

# Build Verification

Before completing a feature run:

npm run lint

npm run build

npm test

All must pass.

---

# Feature Review Checklist

Every feature should verify:

✓ Requirements satisfied

✓ TypeScript errors: 0

✓ ESLint errors: 0

✓ Build passes

✓ Unit tests pass

✓ Manual testing completed

✓ Playwright verification completed (when applicable)

✓ Documentation updated

---

# Error Scenarios

Always test:

- Invalid input
- Missing permissions
- Missing data
- Network failures
- Database failures (where practical)

---

# Test File Naming

Example:

```
create-client.test.ts
```

---

# AI Instructions

Before marking a feature complete:

1. Run lint.
2. Run build.
3. Create tests for new server actions.
4. Execute Playwright for critical flows.
5. Verify manual testing.
6. Report uncovered edge cases.

---

# Definition of Done

A feature is complete only if:

- Code is implemented
- Tests pass
- Manual verification completed
- Review completed
- Documentation updated
- Ready for production