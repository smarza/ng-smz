# Feature Specification: End-to-end checks for demo builder use cases

**Feature Branch**: `223-playwright-demo-e2e`  
**Created**: 2026-03-23  
**Status**: Draft  
**Input**: User description: "Add E2E testing with Playwright for every use case of the demo project. The demo project is the showroom of the libraries smz and it covers the main functionalities. The use cases are all based on fluent builders. Would be great to have all the e2e testing infrastructure working and to start we could have a set of tests to make a mvp. The demo use cases are made to document features and guide how to use/implement them. I'm not sure if utilize the use cases as is today is a good idea because they don't have a real case easy to be tested. The goal of having the E2E is to cover UI components supported/expected behaviors in order to make the library more robust and reliable. The tests should mainly cover the builders features since the library is based on builders to create ui components. I would like to see consistent UI behaviors. I believe the E2E tests should cover a single builder feature or a more complex case scenario use case. It depends on what will have better results for the coverage and maintenance. If you think we need a separated project to have the E2E and not use the demo project, let me know. I'm open for suggestions. This spec will not cover unit tests, which will be covered in another moment. This is more about the builders features and visual UI behaviors."

## Clarifications

### Session 2026-03-23

- Q: When should continuous integration run the end-to-end suite on pull requests? → A: On pull requests that change the **demos** application and/or in-scope **library** code (published packages such as **@ngx-smz/core** / **@ngx-smz/layout** sources); E2E is not required for every PR when changes touch only unrelated areas (exact path rules belong to planning). Optional lighter checks or skips for unrelated changes are allowed if documented.
- Q: Which browser engines must merge-blocking CI use for the MVP suite? → A: **Chromium** only (single engine for PR/merge gates). Contributors MAY run other engines locally or in optional non-blocking jobs; multi-engine CI is not required for MVP.
- Q: How many automatic retries should merge-blocking CI allow for flaky end-to-end runs? → A: **One retry** (per failed job or scenario, as configured in planning) before reporting failure; chronic flakiness must still be fixed rather than masked by more retries.
- Q: May merge-blocking MVP scenarios rely on external (internet) HTTP/API services? → A: **No** — gated scenarios MUST use local/demo data, in-process behavior, or **documented mocks/fixtures** so CI does not depend on third-party availability or network flakiness.
- Q: Should merge-blocking CI retain diagnostic artifacts when the end-to-end suite fails? → A: **Yes** — each failed merge-blocking run MUST produce **retrievable** artifacts (e.g. screenshots, browser trace, and/or structured logs) so failures can be diagnosed without reproducing locally first.

## Engineering alignment *(workspace)*

When implementation affects **@ngx-smz/core**, **@ngx-smz/layout**, or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules, **Vitest** for unit tests, **Playwright** for E2E, public API documentation, and **CHANGELOG.md** updates for user-visible library changes.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Reliable automated checks for builder-driven UI (Priority: P1)

As a library maintainer or consumer, I want automated end-to-end checks that exercise the demo showroom so that builder-configured components behave consistently with documented expectations and regressions are caught before release.

**Why this priority**: This is the core value: confidence in builder output and visible UI behavior without relying only on manual demos.

**Independent Test**: Run the end-to-end suite against a running demo application; failures indicate a mismatch with expected labels, visibility, validation, or interaction outcomes for scenarios in scope.

**Acceptance Scenarios**:

1. **Given** the demo application is built and served for testing, **When** the automated end-to-end suite runs, **Then** it completes with a defined pass/fail result for each scenario in the MVP scope.
2. **Given** a regression in a covered builder or UI behavior, **When** the suite runs, **Then** at least one scenario fails in a way that points to the affected behavior (not only a generic crash).

---

### User Story 2 - Working E2E workflow for contributors (Priority: P1)

As a contributor, I want a documented, repeatable way to run and extend end-to-end checks locally (and in continuous integration) so that adding or changing builder features includes a clear path to add or update scenarios.

**Why this priority**: Infrastructure that nobody can run does not protect the library; this unlocks maintenance and scaling of coverage.

**Independent Test**: A new contributor follows project documentation and runs the suite successfully against the demo application; CI runs the same suite on pull requests that change demos or in-scope library code.

**Acceptance Scenarios**:

1. **Given** a clean development environment with repository dependencies installed, **When** a contributor follows the documented steps, **Then** they can execute the full MVP end-to-end suite locally.
2. **Given** a pull request that changes the **demos** app or in-scope library sources, **When** continuous integration runs, **Then** the end-to-end suite runs automatically on the **Chromium**-class engine, applies at most **one** automatic retry for transient failures as specified in functional requirements, and blocks merge if failures persist according to project policy.
3. **Given** a pull request that changes only areas outside demos and in-scope libraries, **When** continuous integration runs, **Then** the pipeline does not require the full E2E suite unless project policy documents an exception (e.g. shared infrastructure that affects the demo build).
4. **Given** a merge-blocking end-to-end run that ends in failure, **When** a reviewer inspects the continuous integration output, **Then** retrievable diagnostic artifacts (per functional requirements) are available for that failure.

---

### User Story 3 - MVP first, then breadth aligned with maintenance (Priority: P2)

As a maintainer, I want an initial subset of tests that proves the approach and covers the highest-risk builder and UI behaviors first, with a clear backlog to extend toward all demo use cases, choosing per-scenario granularity (single builder capability vs. fuller flow) based on signal and maintenance cost.

**Why this priority**: Delivering value early avoids a big-bang effort; scope and test shape can be tuned once the pipeline is real.

**Independent Test**: The MVP set is listed and traceable to demo routes or use-case identifiers; a written rationale or backlog exists for expanding coverage.

**Acceptance Scenarios**:

1. **Given** the MVP scope is agreed, **When** stakeholders review the suite inventory, **Then** each MVP scenario maps to at least one documented builder or UI behavior the libraries are meant to support.
2. **Given** expansion work, **When** new scenarios are added, **Then** they follow the same patterns and naming conventions as the MVP so the suite remains understandable.

---

### Edge Cases

- **Demo pages optimized for documentation, not testability**: Some use-case pages may mix many concerns or lack stable anchors; scenarios may need dedicated test-friendly markup (e.g. stable labels or roles) without changing the library’s public API—details belong to planning/implementation.
- **Timing and async**: Visibility rules, async validation, and animations can cause flaky results; scenarios should prefer deterministic waits on user-observable conditions rather than fixed sleeps where possible.
- **Localization and copy**: Tests should target stable accessibility roles, labels agreed for test purposes, or structure—not brittle exact strings that change with documentation edits unless those strings are part of the contract.
- **Scope vs. unit tests**: Behaviors that are purely logical with no UI surface belong to unit tests in a separate effort; this feature focuses on what users see and do in the browser.
- **Optional separate “E2E-only” application**: If the showroom remains hard to stabilize, a minimal companion app that reuses the same builders may be introduced later; that is an implementation decision and does not change the outcome goals in this specification.
- **Path filters and missed regressions**: Narrow CI triggers may omit E2E when a change indirectly breaks the demo (e.g. shared build config); planning SHOULD define safeguards such as periodic full runs on main or explicit paths for shared tooling that affects demos or libraries.
- **Cross-browser differences**: MVP merge gates assume **Chromium**-class behavior; defects that appear only in Firefox or WebKit are out of scope for MVP acceptance unless a later specification expands the engine matrix.
- **Retries vs. real defects**: At most **one** automatic retry on merge-blocking CI reduces noise from timing flakes; if a scenario still fails after retry, the gate MUST fail. Teams MUST not increase retries indefinitely to hide unstable tests or application bugs.
- **External services**: Demo routes that today call real remote APIs are **not** valid merge-blocking MVP targets unless refactored or wrapped for tests (fixtures, mocks, or stubbed backends) so runs stay deterministic and offline-safe for CI.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The workspace MUST provide automated end-to-end checks (browser-level) that run against the **demos** application as the primary integration surface for builder-driven UI, consistent with the constitution’s expectation that consumer apps validate integration when library behavior is affected.
- **FR-002**: The MVP suite MUST cover a defined subset of demo use cases or routes, prioritized by risk and library impact (e.g. common inputs, visibility, validation, submission flows), with each scenario asserting observable UI outcomes aligned with builder configuration.
- **FR-003**: End-to-end scenarios MUST be organized so each test maps clearly to one or more builder capabilities or user-visible behaviors (single-feature or multi-step flows), with names and structure that support maintenance and failure diagnosis.
- **FR-004**: Running the suite MUST produce an unambiguous pass/fail result suitable for local development and for blocking merges in CI when failures occur in scope.
- **FR-005**: Contributors MUST have documented prerequisites and steps to run the suite locally. CI MUST execute the same suite (or an agreed subset if resource constraints are documented) on pull requests that modify the **demos** application and/or in-scope **library** sources; CI MUST NOT require that suite for pull requests that touch only unrelated paths unless project policy documents exceptions (e.g. shared infrastructure that affects building or serving the demo). Exact path patterns are defined during planning.
- **FR-006**: The feature explicitly EXCLUDES automated **unit** tests for library internals; those are out of scope and may be addressed in a separate specification.
- **FR-007**: Tests MUST aim for consistent, repeatable UI outcomes: where the demo does not expose stable hooks, the implementation plan MAY add non-breaking test affordances (e.g. accessibility or data attributes on demo-only wrappers) rather than testing only incidental markup.
- **FR-008**: Expansion beyond MVP MUST be traceable (backlog or checklist) toward “every use case in the demo” without requiring a single release to implement all scenarios at once.
- **FR-009**: Merge-blocking continuous integration MUST run the MVP end-to-end suite against a **Chromium**-class browser engine only. Running **Firefox**, **WebKit**, or additional channels MAY be documented for local development or optional scheduled jobs but MUST NOT be required for pull-request acceptance unless a future specification changes this.
- **FR-010**: Merge-blocking continuous integration MUST allow at most **one** automatic retry per failed end-to-end job or scenario (exact granularity defined during planning) to mitigate transient flakes. Local runs MAY use zero retries. A result MUST still be reported as failed if the scenario or job does not pass after the retry; increasing retries beyond one to bypass unstable tests or bugs is NOT permitted without revising this specification.
- **FR-011**: Every scenario included in the **merge-blocking MVP** suite MUST NOT depend on outbound calls to external HTTP/API services over the public internet. Scenarios MUST rely on local or embedded data, purely client-side behavior, or **documented** mocks/fixtures/stubs under team control. If a demo page currently requires live backends, it MUST be adapted (without changing the library’s public API) or excluded from MVP gates until it can meet this rule.
- **FR-012**: Merge-blocking continuous integration MUST attach or publish **retrievable diagnostic artifacts** for every failed end-to-end run, including at minimum **one** of: screenshot capture on failure, interactive trace (or equivalent step recording), or structured text logs sufficient to locate the failing scenario and step. Exact formats and retention duration MAY be defined during planning; success-only runs are not required to retain full traces if documented.

### Key Entities *(include if feature involves data)*

- **Demo use case**: A documented example in the demos project (often driven by fluent builders) that illustrates how to configure features; may correspond to a route, id, or catalog entry.
- **Builder capability**: A configurable aspect of the fluent builders (e.g. field type, validation, visibility, layout) that should manifest as predictable UI behavior.
- **E2E scenario**: An automated check that drives the application like a user and asserts on visible state or outcomes for a given use case or slice of behavior.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: The MVP end-to-end suite contains at least a minimum agreed number of independent scenarios (e.g. not fewer than five distinct behaviors or flows unless the team explicitly records a lower number with justification), each tied to a builder or UI contract the libraries promise.
- **SC-002**: On a representative developer machine, running the full MVP suite completes within a bounded time suitable for frequent feedback (target: under 15 minutes for MVP; documented if hardware-dependent).
- **SC-003**: When a deliberate regression is introduced in a covered behavior, the suite fails in at least one scenario before release, with failure output sufficient to identify the affected area without manual bisection in typical cases; merge-blocking CI failures MUST also meet **FR-012** (retrievable artifacts).
- **SC-004**: At least one maintainer or contributor can follow documentation and run the suite successfully on first attempt in a validation exercise, or documentation is updated until that holds.
- **SC-005**: A written backlog or roadmap lists remaining demo use cases not yet covered by E2E, so progress toward “every use case” is visible and measurable.

## Assumptions

- The **demos** project remains the primary showroom and integration validator; extending it with test-stable affordances is acceptable when documentation pages are not inherently easy to automate.
- Browser-level end-to-end automation follows the tooling and quality gates defined in the workspace constitution (see Engineering alignment above); planning chooses packaging (targets, ports, base URLs) within those rules.
- Merge-blocking E2E uses a **Chromium**-class engine only for MVP; broader cross-browser gates are optional and deferred unless explicitly added later.
- An MVP intentionally defers full parity with “every use case”; success is defined by a working pipeline plus meaningful initial coverage and a clear expansion path.
- Granularity of tests (atomic builder feature vs. composite scenario) is left to planning and iteration, guided by failure signal and maintenance cost rather than fixed in this specification.
- Merge-blocking CI may use **one** automatic retry for flake tolerance; fixing root causes of repeated failures remains required engineering practice.
- Merge-blocking scenarios are **offline-safe** with respect to third-party services: they do not require the internet beyond what the standard toolchain needs to build and run the app in CI.
- Failed merge-blocking runs produce **retrievable** diagnostics (see **FR-012**); artifact retention limits or storage backends are implementation details.

## Out of scope

- Unit tests, integration tests below the browser, and visual-perceptual diff testing unless explicitly added in a future specification.
- Performance benchmarking and load testing of the demo application.
- Rewriting demo use cases solely for aesthetic reasons; changes should be minimal and motivated by test stability or accessibility.
