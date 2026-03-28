# Research: 234-scoped-type-safety

## Baseline (pre-fix) — 2026-03-28

Counts from workspace search over `*.ts` in each scoped root (`as unknown` matches the substring, including inside `as unknown as`):

| Root | `as unknown` (match count) | ` as any` | `as unknown as` |
|------|----------------------------|-----------|-----------------|
| `demo/` | 2 | 0 | 0 |
| `projects/ngx-smz-ui-spec/` | 0 | 0 | 0 |
| `projects/ngx-smz-ui-spec-host/` | 3 | 0 | 0 |
| `projects/ngx-smz-ui-spec-render/` | 7 | 0 | 7 |

## Phase 0 — Baseline inventory (automated grep, 2026-03-28)

Patterns searched: `as unknown`, `as any`, `as unknown as`, and selected `: unknown` usages in scoped `*.ts` files.

### `projects/ngx-smz-ui-spec-render`

| Location | Pattern | Notes |
|----------|---------|--------|
| `normalize-json-render-tree-input.ts` | `input as unknown as JsonRenderTreeSpec` (lines ~132, 141, 159) | After `isPlainObject` / branch checks; **Decision**: replace with **narrowed variables** or a **typed helper** that returns `JsonRenderTreeSpec` only when predicates pass; avoid double assertion (Principle XII). |
| `validation/validate-spec.ts` | `node as unknown as JsonRenderTreeNode` | **Decision**: refine validation pipeline typing so validated nodes are typed without cast, or use a **type predicate** after structural checks. |
| `validation/validate-spec.spec.ts` | `as unknown as Record<string, unknown>`; `props: [] as unknown as Record<string, unknown>` | Test-only; **Decision**: construct invalid fixtures using **typed test helpers** or `satisfies` + intentional `// @ts-expect-error` for negative tests if needed—avoid double assertion as default style. |

### `projects/ngx-smz-ui-spec-host`

| Location | Pattern | Notes |
|----------|---------|--------|
| `specification-input/ui-render-specification-input.ts` | `JSON.parse(...) as unknown` | Boundary clone; **Decision**: parse to `unknown`, then **narrow** with existing validator types from ui-spec or a dedicated guard returning the document type. |
| `ui-render-input.us1.spec.ts` | `as unknown` on parsed JSON | Tests; align with production narrowing pattern. |

### `demo/ui-spec-demo`

| Location | Pattern | Notes |
|----------|---------|--------|
| `build-login-reference-specification.ts` | `return built as unknown` (two exports) | Known-good builder output; **Decision**: type `built` with **`satisfies`** against the public document type (e.g. flat spec / `UiSpecificationDocument` shape) so typos in `type` literals fail at compile time (**SC-002**). |

### `projects/ngx-smz-ui-spec`

| Location | Pattern | Notes |
|----------|---------|--------|
| *(no `as unknown` / `as any` / double assertion hits in initial grep)* | — | Focus on **explicit `: unknown`** in tests and **`validateUiSpecification(spec: unknown)`** (intentional boundary—see contracts). |
| `json-render-element.types.ts` | `visible?: unknown` on element node | Open-ended expression DSL; **Decision**: evaluate **discriminated union** or **narrower union** for visible if protocol allows; else document as boundary. |
| `json-render-element-builder.ts` | `withVisible(visible: unknown)` | Align public API with chosen `visible` type from protocol types. |
| `validation/validate-ui-specification.ts` | `validateUiSpecification(spec: unknown)` | **Keep** `unknown` at entry; internal narrowing—contractually correct. |

---

## Decisions

### Decision 1: Boundary `unknown` vs fixable `unknown`

**Choice**: Keep `unknown` on **public validation entry points** (`validateUiSpecification`, JSON parse results) per spec **FR-005** and constitution XII §3.

**Rationale**: Those values are **not** trusted at compile time; narrowing is the correct pattern.

**Alternatives considered**: Typing entry as `UiSpecificationDocument` — would lie about runtime trust for external JSON.

### Decision 2: Demo reference specs use `satisfies`

**Choice**: Export or define reference documents with **`satisfies SomeDocumentType`** (imported from **@ngx-smz/ui-spec** public types) instead of `as unknown` on return.

**Rationale**: Preserves literal inference and catches invalid protocol tokens at build time.

**Alternatives considered**: Leave `as unknown` — rejected (violates XII and spec).

### Decision 3: Normalize pipeline in ui-spec-render

**Choice**: Replace `as unknown as JsonRenderTreeSpec` with **explicit control flow** that assigns to a variable of type `JsonRenderTreeSpec` only after predicates, or extract **private helpers** with return types.

**Rationale**: Same runtime branches; stricter static proof.

**Alternatives considered**: Single generic assert helper — rejected as another blanket bypass unless it encodes a real predicate.

### Decision 4: Test fixtures

**Choice**: Prefer **`satisfies`** for valid fixtures; for **negative** tests, use minimal objects plus **`@ts-expect-error`** or small untyped `object` literals where the test name documents intent—avoid `as unknown as` unless a one-off case is documented in Complexity Tracking.

**Rationale**: Keeps production code paths clean while tests remain explicit.

---

## Follow-up (implementation)

1. Re-run ripgrep before merge to ensure no new bypass patterns.
2. Optionally add a **lint rule** or **CI grep** for `as unknown as` in scoped paths (out of scope for this plan unless tasks add it).

## Final (post-fix) — 2026-03-28

Counts after implementation (same `*.ts` roots and patterns as baseline):

| Root | `as unknown` (substring occurrences) | ` as any` | `as unknown as` |
|------|--------------------------------------|-----------|-----------------|
| `demo/` | 0 | 0 | 0 |
| `projects/ngx-smz-ui-spec/` | 0 | 0 | 0 |
| `projects/ngx-smz-ui-spec-host/` | 0 | 0 | 0 |
| `projects/ngx-smz-ui-spec-render/` | 1 | 0 | 1 |

The remaining `as unknown as` lives **only** in `malformedFlatPassThrough` in `normalize-json-render-tree-input.ts` (see [migration-notes.md](./migration-notes.md) and [plan.md](./plan.md) Complexity Tracking).
