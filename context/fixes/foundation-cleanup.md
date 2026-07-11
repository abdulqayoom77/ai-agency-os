# Foundation Cleanup

## Objective

Perform the approved cleanup after the Foundation sprint.

## Approved Changes

- Rename `src/sevices` to `src/services`
- Remove empty directories:
  - actions
  - constants
  - styles
  - utils
  - services (if still empty after rename)
- Remove the unused React import from `src/components/ui/scroll-area.tsx`

## Do NOT Change

- Do not modify shadcn-generated components except removing the unused import.
- Do not remove EmptyState.
- Do not merge DashboardHero and SectionHeader.
- Do not remove siteConfig.description or siteConfig.url.
- Do not remove NavigationItem.badge.
- Do not split sidebar.tsx.
- Do not add new features.

## Acceptance Criteria

- Lint passes.
- Build passes.
- No functional changes.