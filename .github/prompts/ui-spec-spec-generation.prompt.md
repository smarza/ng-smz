---
title: ngx-smz-ui-spec — JSON specification generation
description: >-
  Generate json-render–conformant nested UI specification JSON for @ngx-smz/ui-spec and @ngx-smz/ui-spec-host.
  Same rules as projects/ngx-smz-ui-spec/docs/references/skills/spec-generation/SKILL.md
---

Follow `projects/ngx-smz-ui-spec/docs/references/skills/_shared/protocol-rules.md` and `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`.

Produce a `JsonRenderNestedSpecificationDocument`: `version`, `root` (nested `JsonRenderNestedElementNode` tree), optional `state`. Unique `id` on every node. Align renderer capabilities with `specs/230-ui-spec-ui-render/protocol-coverage-matrix.md`.

Output valid JSON only (fenced block). Do not invent public API types that violate FR-004.
