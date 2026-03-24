# Feature Specification: Fix CI pnpm version conflict

**Feature Branch**: `229-fix-pnpm-ci-github`  
**Created**: 2026-03-24  
**Status**: Draft  
**Input**: User description: "Fix github pipeline issue. e2e-demos failed: pnpm/action-setup@v4 reports multiple pnpm versions (version 10 in Action config vs packageManager in package.json). Remove one source of truth to avoid ERR_PNPM_BAD_PM_VERSION."

**Overview**: Automated checks that run demo applications are failing before any tests start because two different places declare which package-manager version to use. The outcome we need is a reliable pipeline: demos are verified again, and the team has one clear rule for that version so the failure does not return after routine updates.

## Engineering alignment *(workspace)*

When implementation affects **@ngx-smz/core**, **@ngx-smz/layout**, or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules, **Vitest** for unit tests, **Playwright** for E2E, public API documentation, and **CHANGELOG.md** updates for user-visible library changes.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Restore passing e2e demo pipeline (Priority: P1)

A contributor or release owner relies on the continuous integration job that runs end-to-end demos (`e2e-demos`) to validate that demo applications still work against the libraries. Today that job fails immediately during package-manager setup because the automation declares one pnpm version while the repository declares another, which the setup step treats as an error.

**Why this priority**: Without a green pipeline, changes cannot be merged confidently and demo quality is not continuously verified.

**Independent Test**: Trigger the same CI workflow that previously failed and confirm the package-manager setup step completes and the job can proceed to later stages.

**Acceptance Scenarios**:

1. **Given** the repository declares a package manager and version in its root metadata, **When** the e2e-demos workflow runs, **Then** the step that installs or activates pnpm completes without a “multiple versions” conflict error.
2. **Given** a clean run on the default branch after the fix, **When** the workflow is re-run without code changes, **Then** the package-manager setup step still succeeds.

---

### User Story 2 - Single authoritative pnpm version for CI (Priority: P2)

Maintainers need predictable behavior: the version used in automation must not fight with the version recorded in repository metadata.

**Why this priority**: Prevents recurring CI breaks when one side is updated and the other is forgotten.

**Independent Test**: Review automation configuration and repository metadata together and confirm only one place defines the exact pnpm version the setup step must honor (or the setup step is configured to derive it unambiguously from one source).

**Acceptance Scenarios**:

1. **Given** the intended pnpm release for the workspace, **When** an engineer inspects CI configuration and root package metadata, **Then** they do not find two incompatible version declarations for the same setup action.
2. **Given** a dependency or tooling update that bumps the pinned package manager in metadata, **When** CI is updated in the same change (or the setup no longer pins a conflicting value), **Then** the pipeline does not regress into the same conflict class.

---

### Edge Cases

- Workflows that install pnpm but do not use the same setup mechanism as `e2e-demos` should either remain valid or be aligned so no workflow hits the same mismatch.
- If a workflow intentionally omits a root `packageManager` field, the automation must still define a single, unambiguous pnpm version (documented as an explicit team choice rather than an accidental drift).
- Forks and pull-request runs use the same workflow definitions; the fix must apply to those runs as well as pushes to the default branch.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The continuous integration definition for the job that runs end-to-end demos MUST be adjusted so the pnpm setup step does not specify a version that conflicts with the repository’s declared package manager line when both are present.
- **FR-002**: The repository MUST retain exactly one authoritative declaration of which pnpm version automated builds use when both workflow configuration and root package metadata participate in version selection, OR the workflow MUST be written so only one of those sources is consulted by the setup step.
- **FR-003**: After the change, running the `e2e-demos` workflow MUST pass the package-manager installation or activation step without `ERR_PNPM_BAD_PM_VERSION` or the equivalent “multiple versions of pnpm specified” failure from the setup action.
- **FR-004**: Documentation or inline comments in the workflow (brief, maintainer-facing) SHOULD state how pnpm version is chosen, so future edits do not reintroduce duplicate pins.

### Key Entities

- **CI workflow**: The named automated job (including its steps) that runs e2e demos and any shared reusable setup it depends on.
- **Root package metadata**: The file that records the intended package manager and version for the workspace (for example via a `packageManager` field).
- **pnpm setup step**: The automation step responsible for installing or selecting pnpm before dependency install.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On three consecutive executions of the `e2e-demos` workflow on the target branch, the pnpm-related setup step completes successfully every time (100% success rate for that step).
- **SC-002**: Within one business day of the fix landing, no new issues are opened reporting the same “multiple versions of pnpm specified” failure for that workflow (qualitative signal of resolution).
- **SC-003**: Across five successful post-fix runs of the workflow, the package-manager setup step finishes in under two minutes of wall-clock time each time under normal automation load.
- **SC-004**: Contributors can see which single source defines the pnpm version (workflow-only, metadata-only, or explicitly documented combination) without reading implementation code outside the workflow and root metadata.

## Assumptions

- The failure log accurately reflects the conflict between the GitHub Action’s `version` input and the root `packageManager` field; resolving one authoritative pin or removing redundancy is sufficient.
- No change to application or library behavior is required beyond making the toolchain consistent for CI; if lockfile or install flags must change, they are incidental to aligning the pnpm version.
- “Same workflow” means the workflow file path and job name used for e2e demos as configured in the repository at merge time.
