---
title: ngx-smz-ui-spec — Builder TypeScript + ui-render host
description: >-
  Generate TypeScript using @ngx-smz/ui-spec builders and host wiring for @ngx-smz/ui-spec-host.
  Same rules as projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md
---

Follow `projects/ngx-smz-ui-spec/docs/references/skills/_shared/protocol-rules.md`.

Use `createUiSpecificationDocumentBuilder`, `createJsonRenderNestedElement`, and related builders; `Build()` must yield a spec interchangeable with equivalent JSON (FR-011). Document host subscriptions to `hostOutcome`, `action`, and `stateBindingChange` per `projects/ngx-smz-ui-spec-host/docs/host-integration.md`.

Keep @ngx-smz/ui-spec modules free of @ngx-smz/core imports where FR-004 applies.
