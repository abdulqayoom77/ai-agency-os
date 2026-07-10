# AI Agency OS Development Workflow

Every feature follows this workflow.

---

## 1. Research (Optional)

Use when the feature is large or requires investigation.

Output:

docs/research/

---

## 2. Feature Specification

Create a feature specification.

Review it before implementation.

---

## 3. Architecture Review

Verify:

- Folder structure
- Existing components
- Existing actions
- Existing database models

Reuse before creating.

---

## 4. Implementation

Implement one logical feature at a time.

Keep commits focused.

---

## 5. Manual Testing

Verify functionality manually.

---

## 6. Unit Testing

Create Vitest tests for:

- Server Actions
- Utilities

---

## 7. Playwright

Test important user flows.

---

## 8. Review

Review:

- Code quality
- Security
- Performance
- Accessibility

---

## 9. Cleanup

Remove:

- console.log
- dead code
- unused imports

---

## 10. Documentation

Update:

- ADRs (if architecture changed)
- Docs (if needed)

---

## 11. Commit

Use Conventional Commits.

---

## 12. Merge

Merge only after all quality gates pass.