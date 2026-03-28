# Contract: Renderer host-observable channel (`@ngx-smz/ui-spec-host`)

## Purpose

Satisfy **FR-010**: validation failures and unsupported constructs MUST surface through a **host-observable, structured channel**—not only `console` logging.

## Requirements

- **Structured errors** include enough detail for authors to correct the specification (**SC-003**).
- **Invalid or unsupported** specs MUST NOT produce a **misleading** fully interactive UI that **silently ignores** declared bindings, actions, validation, visibility, or watchers for features marked unsupported (**FR-014**).
- **Security**: No additional mandatory sanitization layer in **ui-render** for trusted dev-time specs (**FR-017**); **untrusted** sources MUST be hardened **before** calling the renderer.

## Suggested surface (implementation detail)

Exact API shape (e.g. `OutputEmitter`, callback, or injectable token) is chosen during implementation; this contract requires **discoverability** and **testability** from host code (unit tests can assert emitted error payloads).

## Observability

**FR-021**: No mandatory timing/tracing API in initial scope beyond this structured failure/success visibility; optional hooks may be added later (**A-009**).
