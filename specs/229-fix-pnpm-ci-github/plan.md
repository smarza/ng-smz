# Implementation Plan: Fix CI pnpm version conflict

**Branch**: `229-fix-pnpm-ci-github` | **Date**: 2026-03-24 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/229-fix-pnpm-ci-github/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

The **E2E Demos (Playwright)** workflow (`.github/workflows/e2e-demos.yml`) fails at **Setup pnpm** because `pnpm/action-setup@v4` is given `version: 10` while the root `package.json` declares a full **Corepack**-style `packageManager` value (`pnpm@10.26.1+sha512...`). The action rejects that pairing.

**Approach** (from Phase 0 research): Remove the redundant `version` input from the workflow so the root `packageManager` field remains the single source of truth—consistent with `pnpm/action-setup` v4 behavior and the error message’s guidance. Optionally add a one-line workflow comment documenting that policy.

No changes to **@ngx-smz/core**, **@ngx-smz/layout**, or demo application code are required for this fix.

## Technical Context

**Language/Version**: TypeScript / Angular workspace (Node 22 in CI per workflow); change scope is YAML + existing root `package.json` metadata only.

**Primary Dependencies**: pnpm 10.26.1 (pinned via root `packageManager`); GitHub Actions `pnpm/action-setup@v4`, `actions/setup-node@v4`, `actions/checkout@v4`.

**Storage**: N/A (no data stores).

**Testing**: Validation is **CI workflow success** on `e2e-demos` (Playwright job). Local parity: `pnpm install` + `pnpm run e2e:ci` after aligning local pnpm with `packageManager` (Corepack or matching pnpm).

**Target Platform**: `ubuntu-latest` GitHub-hosted runners for the E2E job.

**Project Type**: Nx-style monorepo (Angular libraries under `projects/`, shared E2E under `e2e/`).

**Performance Goals**: Meet spec **SC-003** (setup step under two minutes in normal conditions); no additional performance work.

**Constraints**: Must not reintroduce duplicate pnpm version pins; must keep `pnpm install --frozen-lockfile` behavior; path filters and merge-blocking semantics unchanged.

**Scale/Scope**: One workflow file (`e2e-demos.yml`); only other workflow in repo using `pnpm/action-setup` is this file (verified by search).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Align with `.specify/memory/constitution.md` (ng-smz). Typical gates:

- **Library-first**: **Not applicable** to this change—no library or demo source edits. Demos remain the consumer context for the E2E job once CI is green.
- **ESLint**: **Not applicable**—no TypeScript edits in scope.
- **TypeScript style**: **Not applicable**—no TypeScript edits in scope.
- **Docs**: **Not applicable** to public API—workflow comment only (maintainer-facing, per FR-004).
- **Tests**: E2E job **must pass** after the fix (Playwright suite unchanged; restores ability to run it). No new Vitest scope.
- **CHANGELOG**: **Not required** for root CI-only tooling change (no user-visible library release).
- **Commits**: Regular commits per task group (e.g. workflow edit + comment).

**Post–Phase 1 re-check**: Design remains CI-only; no constitution violations; no Complexity Tracking entries required.

## Project Structure

### Documentation (this feature)

```text
specs/229-fix-pnpm-ci-github/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
.github/workflows/
└── e2e-demos.yml          # E2E Demos (Playwright) — pnpm setup step to fix

package.json               # Root workspace; packageManager field (authoritative pnpm pin)
pnpm-lock.yaml

projects/
├── demos/                 # Demo apps exercised by Playwright
├── ngx-smz-ui/            # @ngx-smz/core
└── ngx-smz-ui-layout/     # @ngx-smz/layout

e2e/                       # Playwright tests, config consumed by e2e:ci
playwright.config.ts
```

**Structure Decision**: This feature modifies only **`.github/workflows/e2e-demos.yml`** (remove conflicting `version` under `pnpm/action-setup`). Root **`package.json`** stays the single declaration of pnpm via **`packageManager`** unless a future task explicitly changes that pin (out of scope unless bumping pnpm is required elsewhere).

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations; no rows required.
