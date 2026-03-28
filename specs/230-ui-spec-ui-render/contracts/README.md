# Contracts: JSON-Render product stack

This folder holds **interface contracts** for libraries and hosts implementing the feature spec (`spec.md`).

| Document | Audience | Purpose |
|----------|----------|---------|
| `ui-spec-protocol.md` | **ui-spec** consumers, skills, validators | Canonical input shape and interchangeability rules. |
| `renderer-host-channel.md` | **ui-spec-host** hosts | Structured validation and failure outcomes (**FR-010**). |
| `demo-api-contract.md` | **`demo/ui-spec-demo`** + **.NET 10** demo API authors | Local-only HTTP contract for the two JSON UI-spec endpoints (**FR-024**). |
| `workspace-integration.md` | Maintainers | Repo-wide rename and cleanup: **FR-027**–**FR-032**, **SC-011** (scripts, VS Code, CI, `tsconfig`, demos). |

Normative semantics remain in `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` unless the workspace updates that document with a version note (**A-001**).
