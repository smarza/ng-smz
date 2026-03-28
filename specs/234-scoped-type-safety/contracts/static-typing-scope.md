# Contract: static typing scope and boundaries (234-scoped-type-safety)

## Purpose

Define what **honest typing** means for this initiative so implementers, reviewers, and tools share the same expectations—aligned with `.specify/memory/constitution.md` **Principle XII** and [spec.md](../spec.md) **FR-004** / **FR-005**.

## Invariants

1. **No unsafe assertions** to silence the compiler in scoped code paths, except entries documented in **plan Complexity Tracking** with a migration path.
2. **Known literals** (reference specifications, demo fixtures, in-repo config objects) **MUST NOT** be given types that erase checking—use **`satisfies`**, explicit types, or builder return types that reference public document types.
3. **True boundaries** (untrusted JSON, clipboard, network) **MAY** use `unknown` at the entry point and **MUST** narrow before use (validators, type guards, protocol validation functions).

## Public API surfaces

| Package | Boundary examples | Typing rule |
|---------|-------------------|-------------|
| **@ngx-smz/ui-spec** | `validateUiSpecification(spec: unknown)` | **Keep** `unknown` at entry; return typed issues; internal code uses narrowed types. |
| **@ngx-smz/ui-spec-render** | `normalizeJsonRenderTreeInput(input: unknown)` | **Keep** `unknown` at entry; **eliminate** `as unknown as JsonRenderTreeSpec` inside by structuring branches so TypeScript proves the result type. |
| **@ngx-smz/ui-spec-host** | Clone/parse helpers returning parsed JSON | Parse as `unknown`, then narrow; do not return `as unknown` as the final “typed” value without narrowing. |
| **demo/ui-spec-demo** | Reference spec builders | Returns **must** be typed with `satisfies` or equivalent—no `return built as unknown`. |

## Compatibility

- Prefer **non-breaking** changes: narrow overloads, add generics, or use `satisfies` at call sites.
- **Breaking** typing changes require changelog entry and migration notes per constitution **VI** and **VIII**.

## Verification

- `ng build` for each touched library and **ui-spec-demo** succeeds.
- Representative invalid protocol token in a typed reference literal **fails** TypeScript build (**SC-002**).
- Runtime behavior unchanged except documented correctness fixes (**FR-006**).
