# Research: Strong typing for UI specification element types

**Feature**: `233-ui-spec-strong-typing`  
**Date**: 2026-03-28

## 1. Single source of truth for protocol kinds (FR-003)

### Decision

**@ngx-smz/ui-spec** MUST depend on the canonical exports from **@ngx-smz/ui-spec-render**:

- `JsonRenderProtocolElementKind`
- `JSON_RENDER_PROTOCOL_ELEMENT_KINDS`
- `isJsonRenderProtocolElementKind` (for validation helpers if needed)

Add **`@ngx-smz/ui-spec-render` as a `peerDependency`** (and devDependency for workspace tests) of **@ngx-smz/ui-spec**, aligned with semver used by **@ngx-smz/ui-spec-host** (which already peers both packages). Implementation imports types from `@ngx-smz/ui-spec-render` in `json-render-element.types.ts` and builders; **public-api** may re-export `JsonRenderProtocolElementKind` for consumer convenience (decision in implementation: re-export vs “import type only” — prefer re-export to avoid forcing consumers to add a second import path for the same concept).

### Rationale

Avoids a second hand-maintained string union in **@ngx-smz/ui-spec** that would drift from `JSON_RENDER_PROTOCOL_ELEMENT_KINDS`. Matches the spec requirement for one auditable link (**SC-002**, **SC-004**).

### Alternatives considered

| Alternative | Rejected because |
|-------------|------------------|
| Duplicate const + union in **@ngx-smz/ui-spec** only | Violates FR-003; drift risk |
| New tiny shared package `@ngx-smz/json-render-protocol` | Constitution VII (YAGNI); extra publish surface |
| `string` union generated at build from JSON | No existing generator; heavier than peer + import |

## 2. `JsonRenderElementNode.type` and deserialized JSON (FR-002, FR-005)

### Decision

Set **`JsonRenderElementNode['type']`** to **`JsonRenderProtocolElementKind`** in the published type definition. **validateUiSpecification** (and host pipeline) remain responsible for rejecting unknown strings at runtime; TypeScript consumers parsing `unknown` JSON use narrowing, assertions, or validation results — same pattern as other validated interchange types.

### Rationale

Matches “code-authored trees” and protocol interchange; aligns builder output with the type model.

### Alternatives considered

| Alternative | Rejected because |
|-------------|------------------|
| Keep `type: string` on node, only narrow builder | Weakens FR-002; two mental models |
| Branded `string` type | More ceremony; protocol union is already closed |

## 3. Factory and builder signatures (FR-001)

### Decision

- `createElement(elementId: string, type: JsonRenderProtocolElementKind): JsonRenderElementBuilder`
- `JsonRenderElementBuilder` stores `nodeType` as `JsonRenderProtocolElementKind` (constructor becomes part of internal/public contract as today).

### Rationale

Compile-time rejection of invalid literals; aligns with User Story 1.

## 4. Host: legacy `smz.*` support (FR-007, SC-005)

### Current behavior

`projects/ngx-smz-ui-spec-host/src/lib/catalog/supported-ui-render-kinds.ts` treats **both** protocol kinds and a fixed **`LEGACY_SMZ_FLAT_ELEMENT_TYPES`** set as supported. **`collectUnsupportedCatalogKindIssues`** runs on the **normalized flat** document **after** `validateUiSpecification` in `resolveUiRenderSpecificationHostOutcome`, so legacy-tagged elements currently pass catalog checks.

### Decision

Remove **`LEGACY_SMZ_FLAT_ELEMENT_TYPES`** and any branch that treats `smz.*` as supported in **`isSupportedUiRenderKind`**. Implementation becomes: **supported iff** `isJsonRenderProtocolElementKind(elementType)` (either by direct import from **@ngx-smz/ui-spec-render** or thin wrapper — avoid duplicating the list).

### Rationale

Meets User Story 4 and **SC-005**; host “supported kind” matches documented protocol only.

### Alternatives considered

| Alternative | Rejected because |
|-------------|------------------|
| Keep legacy in host but warn | Spec requires non-acceptance, not soft deprecation |
| Map `smz.*` → protocol before catalog check | Hides legacy interchange; contradicts “no silent compatibility” for host validation |

## 5. `normalizeJsonRenderTreeInput` and legacy flat `smz.*` documents (FR-005, FR-007)

### Current behavior

`projects/ngx-smz-ui-spec-render/src/lib/import/normalize-json-render-tree-input.ts` can convert flat documents whose `elements[].type` use **`smz.*`** into a nested tree with **protocol** `type` strings.

### Decision (recommended)

**Phase implementation in two steps** (if needed to reduce blast radius):

1. **Host + ui-spec typing + demo/tests** as above.
2. **Render package**: Either (A) **remove** the legacy flat `smz.*` branch from the **default** `normalizeJsonRenderTreeInput` entry point and expose an explicit **`migrateLegacySmzFlatSpecification`** (or similar) for migration tooling and unit tests, or (B) remove legacy conversion entirely and update all **ui-spec-render** tests to use protocol `type` only.

**Preferred**: **(A)** or **(B)** with full test migration — choose in **tasks** based on remaining `smz.*` references under `projects/ngx-smz-ui-spec-render` (grep). Goal: no “accidental” acceptance of legacy wire format as the primary path while the host is protocol-only.

### Rationale

Closing the host catalog loophole is necessary but not sufficient if **normalize** still silently upgrades `smz.*` when called directly; the spec’s “single interchange” intent is clearer when legacy conversion is explicit and non-default.

### Alternatives considered

| Alternative | Rejected because |
|-------------|------------------|
| Leave normalize unchanged | Leaves a second path that accepts legacy types without catalog |
| Delete normalize legacy without migration helper | May complicate one-off migrations documented in FR-006 |

## 6. Build order

### Decision

**@ngx-smz/ui-spec-render** MUST build before **@ngx-smz/ui-spec** once **@ngx-smz/ui-spec** imports from render at compile time. **@ngx-smz/ui-spec-host** already depends on both; order remains **render → ui-spec → host** for local and CI builds (**constitution Principle XI**).

## Open items for `/speckit.tasks` (not blockers for this plan)

- Exact list of files under **ui-spec-render** / **ui-spec-host** still using `smz.*` in fixtures (finalize test updates).
- Whether to re-export `JsonRenderProtocolElementKind` from **@ngx-smz/ui-spec** `public-api.ts` (recommended: yes, with JSDoc pointing to protocol docs).
