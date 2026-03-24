# Contract: pnpm setup in GitHub Actions (ng-smz)

## Purpose

Define how CI installs/selects **pnpm** so it never conflicts with root **`packageManager`** when using `pnpm/action-setup@v4`.

## Rules

1. **Single source of truth**: The pnpm **exact version** used in CI MUST come from **either**:
   - the root `package.json` **`packageManager`** field (preferred for this repository post-fix), with the workflow **not** setting `with.version` on `pnpm/action-setup`, **or**
   - an explicit `with.version` on `pnpm/action-setup` **only if** root `packageManager` is absent or intentionally not used (must be documented).

2. **Forbidden state**: Workflows MUST NOT set `with.version` on `pnpm/action-setup` to a value that disagrees with the semver/integrity implied by root `packageManager` when both are present.

3. **Install command**: After setup, dependency install MUST continue to use **`pnpm install --frozen-lockfile`** (or a stricter documented policy) unless the spec explicitly changes release process.

4. **Discovery**: New workflows that invoke pnpm MUST be checked for the same pattern (grep for `pnpm/action-setup` and `version:`).

## Verification

- **Automated**: The `e2e-demos` job completes the **Setup pnpm** step without the “multiple versions of pnpm specified” error.
- **Manual**: Opening `.github/workflows/e2e-demos.yml` shows a maintainer comment pointing to `packageManager` as the version source (per spec FR-004).

## Related

- Feature spec: `specs/229-fix-pnpm-ci-github/spec.md`
- Playwright merge gate paths: `specs/223-playwright-demo-e2e/contracts/ci-merge-gate-contract.md` (orthogonal; this contract adds pnpm setup rules)
