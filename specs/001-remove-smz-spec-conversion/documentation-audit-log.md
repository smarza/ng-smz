# Documentation audit log (SC-005)

Feature: **001-remove-smz-spec-conversion** — reviewed surfaces after removing the SMZ-only interchange layer.

| Surface | Status |
|---------|--------|
| `CHANGELOG.md` | Updated — breaking API renames and migration pointers |
| `projects/ngx-smz-ui-spec-host/README.md` | Updated — `JsonRenderTreeSpec` / normalization entry |
| `projects/ngx-smz-ui-spec-render/src/public-api.ts` | Updated — new exports |
| `specs/001-remove-smz-spec-conversion/contracts/public-api-migration.md` | Reference contract (pre-implementation); aligns with shipped names |
| `.cursor/skills/spec-generation/SKILL.md` | Updated — protocol-only wire vocabulary |
| `.cursor/skills/builder-code/SKILL.md` | Updated — protocol-only wire vocabulary |
| `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` | Updated — callout under Introduction for protocol-first SMZ authoring |

Historical workspace specs under `specs/001-json-render-mvp/` and `specs/230-ui-spec-ui-render/` may still mention older symbol names; treat as **historical** unless refreshed in a follow-up pass.
