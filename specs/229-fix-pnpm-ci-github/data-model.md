# Data model: CI pnpm configuration (conceptual)

This feature does not introduce a database or runtime entities. The following **configuration entities** capture what must stay consistent for the merge-blocking E2E pipeline.

## Entity: Root package metadata

| Field | Description | Validation / rules |
|-------|-------------|-------------------|
| `packageManager` | Declares the exact pnpm package and version (Corepack-style, may include integrity suffix). | Must match the toolchain the team intends for `pnpm install` / lockfile; single line; authoritative when workflows do not pass a competing `version` to `pnpm/action-setup`. |

**Relationships**: Consumed by local tooling, Corepack, and—after the fix—by `pnpm/action-setup` without a duplicate workflow `version` pin.

## Entity: E2E CI workflow (`e2e-demos`)

| Field | Description | Validation / rules |
|-------|-------------|-------------------|
| Job id | `e2e-demos` | Must remain merge-blocking per project policy; path filters unchanged by this feature. |
| `Setup pnpm` step | Uses `pnpm/action-setup@v4`. | Must not specify `version` when root `packageManager` is set (post-fix invariant), or must specify a non-conflicting single source per FR-002. |
| Downstream steps | `pnpm install --frozen-lockfile`, Playwright browser install, `pnpm run e2e:ci`. | Depend on successful pnpm activation. |

**Relationships**: Depends on **Root package metadata** for pnpm version selection; triggers **Artifact bundle** on failure (existing contract).

## Entity: pnpm setup resolution

| State | Meaning |
|-------|--------|
| **Conflict** | Workflow `version` + `packageManager` both specify pnpm → action error (pre-fix). |
| **Resolved** | Exactly one explicit pin drives the installed pnpm (post-fix: `packageManager` only). |

No state machine persistence—logical states for review and testing only.
