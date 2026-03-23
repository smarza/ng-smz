# Contract: E2E scenario definition (demos)

## Purpose

Defines how Playwright tests are named, linked to demo **use cases**, and asserted so that FR-003 (clear mapping) and FR-007 (stable hooks) hold.

## Scenario identity

- **`scenarioId`**: Unique within repo; pattern `area-topic-detail` (kebab-case), e.g. `forms-visibility-multiselect-options`.
- **File**: `e2e/<area>/<scenarioId>.spec.ts` or `e2e/<scenarioId>.spec.ts` if flat.
- **`test.describe`**: Human title + optional `scenarioId` in comment for grep.

## Route contract

- Each scenario MUST document **`baseURL` + path** to reach the target use case.
- If demos uses a sidebar or deep link, the test MUST encode navigation steps in `Given` (open menu → click use case) or use a direct URL if supported.

## Selector contract

1. **Preferred**: `page.getByRole(...)`, `getByLabel`, `getByPlaceholder` (accessible names).
2. **Secondary**: `getByTestId('...')` where demos exposes **`data-testid`** on a wrapper (demo-only; no library API change).
3. **Avoid**: Long CSS chains and brittle copy unless copy is part of the contract (spec: localization edge case).

## Assertion contract

- Assertions MUST describe **user-visible** state (visible/hidden, enabled/disabled, error text present).
- Do not assert on internal Angular form control values unless exposed in DOM for users.

## Merge-blocking eligibility (FR-011)

Before marking `mergeBlocking: true` in docs or tags:

- [ ] No live calls to public internet APIs during the scenario.
- [ ] Data comes from demo defaults, fixtures, or mocks under repo control.

## Traceability

- In scenario file header comment, list: **`useCaseId`(s)** from demos catalog, **builder capabilities** exercised, link to `spec.md` FR IDs if useful.
