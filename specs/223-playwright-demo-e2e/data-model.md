# Data model: E2E feature (conceptual)

This feature does not introduce a persisted database. These entities describe **catalog and runtime concepts** for tests, demos, and reporting.

## Demo use case

| Field | Description |
|--------|-------------|
| `useCaseId` | Stable string id from demos catalog (e.g. forms use-case `id` in TypeScript). |
| `title` | Human-readable title shown in UI (may change; avoid as sole selector). |
| `route` | Angular route path to open the use case in **demos**. |
| `builderFocus` | Which builder capabilities the example stresses (validation, visibility, layout, …). |

**Relationships**: Many demo use cases map to one **E2E scenario** each (or one scenario covers multiple use cases if explicitly grouped).

## Builder capability

| Field | Description |
|--------|-------------|
| `name` | Conceptual name (e.g. `required`, `visibilityFunction`, `multiselect`). |
| `observableOutcome` | What the user sees when it works (error text, hidden section, disabled control). |

**Validation rules**: Assertions in tests MUST tie to an observable outcome, not internal builder state.

## E2E scenario

| Field | Description |
|--------|-------------|
| `scenarioId` | Snake-case or kebab-case id used in test file name and `test.describe` (e.g. `forms-visibility-multiselect`). |
| `specFile` | Path under `e2e/` containing the Playwright test. |
| `givenRoute` | Starting URL path (may include query if demos uses it). |
| `preconditions` | Fixtures, auth, or data setup (usually none for offline demos). |
| `assertions` | List of user-visible checks (role, label, text fragment, visibility). |
| `mergeBlocking` | Boolean; `true` only if FR-011 (no external APIs) and FR-012 (artifacts) satisfied. |

**State transitions**: `skipped` → `active` (in MVP) → `deprecated` if demo removes the use case.

## CI run (reporting)

| Field | Description |
|--------|-------------|
| `runId` | CI run identifier. |
| `outcome` | `passed` / `failed`. |
| `artifactUris` | Links/paths to trace, screenshot, HTML report (FR-012). |

**Volume**: Retention duration is implementation-defined; not constrained by spec beyond retrievability on failure.
