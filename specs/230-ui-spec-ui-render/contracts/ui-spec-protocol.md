# Contract: UI specification protocol input (`@ngx-smz/ui-spec`)

## Purpose

Define the **single canonical notion** of specification input for the renderer stack (**FR-011**): any **semantically equivalent** representation MUST produce **indistinguishable** validation, rendering, and host-observable outcomes when the protocol and coverage matrix say the features are supported.

## Inputs

1. **Static document**: JSON (or equivalent) parsed to the **UI specification** value shape exported by **`@ngx-smz/ui-spec`**.
2. **Builder output**: Result of **`Build()`** from fluent builders—same **logical** specification as (1) when equivalent.

## Requirements

- **No SMZ catalog names** in public **ui-spec** identifiers (**FR-004**); vocabulary matches the workspace json-render documentation.
- **Validation** MUST reject invalid specs with structured errors (see `renderer-host-channel.md`); **ui-spec** owns full protocol coverage (**FR-013**).
- **Streaming** of partial bytes before a complete spec exists is **out of scope** for the mandatory contract (**A-005**); hosts assemble a **complete** value before invoking validation/render.

## Versioning

Protocol evolution: **ui-spec** updates first when the normative doc adds constructs (**Edge case: Protocol version drift**); **ui-render** tracks implementation via the **protocol coverage matrix**.
