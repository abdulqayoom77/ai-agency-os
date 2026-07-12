# Feature Plan

Create a feature specification from a roadmap item or feature request.

## Purpose

This command generates a complete feature specification ready for architecture review.

## Instructions

1. Read `docs/roadmap.md` to identify the target feature.
2. Read `context/templates/feature-template.md` for the spec structure.
3. Determine which `design/` documents apply based on the feature type.
4. Generate the specification inside `context/features/<feature-name>/`:

```
context/features/<feature-name>/<feature-name>.md
```

5. The spec must include all sections from the template:
   - Objective
   - Business Value
   - Scope
   - Dependencies
   - Technical Plan (database, server actions, components, with premium-* reuse check)
   - UI / Design References (specific `design/` docs to follow)
   - Validation
   - Authorization
   - Testing Plan
   - Acceptance Criteria
   - Definition of Done
   - Changelog Entry

6. Update `context/current-feature.md` with:

```
Feature: <name>
Phase: Specification
Status: Draft
```

7. Present the spec to the user for approval before proceeding.

## Rules

- Do not modify source code.
- Do not modify workflow files.
- Do not begin implementation.
- Stop after presenting the spec.
- Wait for user approval.

## Next Step

After the spec is approved, run:

```
/feature review
```
