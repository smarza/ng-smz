# Research: Fix CI pnpm version conflict

## 1. Conflict root cause

**Decision**: The failure is caused by specifying **two** pnpm version sources: `pnpm/action-setup@v4` `with.version: 10` and the root `package.json` `packageManager` field (`pnpm@10.26.1+sha512...`).

**Rationale**: The action’s self-installer compares these and aborts with “Multiple versions of pnpm specified” and guidance to remove one, matching the observed `e2e-demos` log.

**Alternatives considered**:

- **Pin workflow to exact semver** (e.g. `10.26.1`) to match `packageManager` — works but duplicates the pin and risks drift when `packageManager` is bumped without updating the workflow.
- **Remove `packageManager` and keep only `version: 10` in the action** — weakens Corepack-style reproducibility and diverges from common monorepo practice; root metadata is the usual team contract.

## 2. Recommended fix

**Decision**: **Remove** the `version` key from the `pnpm/action-setup` step in `.github/workflows/e2e-demos.yml` so **`packageManager` in root `package.json` is the only explicit pin.**

**Rationale**:

- Satisfies FR-001, FR-002, FR-004 (single source + documentable policy).
- `pnpm/action-setup` v4 is designed to cooperate with the `packageManager` field when present; omitting `version` avoids the conflict class.
- Bumping pnpm later is a one-place edit (`packageManager` + lockfile as usual).

**Alternatives considered**:

- **Set `version: 10.26.1`** (exact) in the workflow — acceptable but redundant; two places to maintain.
- **Use only major `10` in workflow and remove hash from `packageManager`** — unnecessary churn and loses exact reproducibility from the hash.

## 3. Blast radius

**Decision**: Only **`.github/workflows/e2e-demos.yml`** uses `pnpm/action-setup` in this repository (search confirmed). No other workflow file needs the same edit unless new workflows copy the old pattern.

**Rationale**: Spec edge case “other workflows” is satisfied by verification pass; no additional files today.

## 4. Local developer parity

**Decision**: Contributors should use a pnpm version compatible with `packageManager` (e.g. enable **Corepack** or install matching pnpm). CI will install the version implied by `packageManager` once the duplicate workflow pin is removed.

**Rationale**: Aligns local and CI behavior without encoding a third version string in the plan.

## 5. Node setup ordering

**Decision**: Keep current order: **checkout → pnpm setup → setup-node with pnpm cache → install**. No change required for the version fix.

**Rationale**: `actions/setup-node` with `cache: 'pnpm'` expects pnpm to be available; existing order is standard for this stack.
