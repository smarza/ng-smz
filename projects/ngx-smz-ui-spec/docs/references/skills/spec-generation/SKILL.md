---
name: ngx-smz-ui-spec-generation
description: >-
  Produces json-render–conformant UI specification JSON for the SMZ stack from natural-language intent.
  Uses the same protocol rules as repository docs and @ngx-smz/ui-spec types. Use when the user asks to generate,
  author, or revise a UI spec, json-render document, declarative screen JSON, or playground-style specification for
  ngx-smz-ui-spec / ui-render.
---

# UI specification generation (json-render protocol)

## When to use this skill

Apply when the user wants **JSON** (or a JSON-like artifact) representing a **canonical json-render specification** (string **`root`** + flat **`elements`** map) suitable for **`@ngx-smz/ui-spec`** validation and **`@ngx-smz/ui-spec-host`**, including login flows, forms, stacks, and actions described in prompts.

## Rules you MUST follow

Read and apply **[protocol rules](../_shared/protocol-rules.md)**. They are canonical for vocabulary, document shape, matrix alignment, and **FR-004**.

## Workflow

1. **Clarify intent**  
   If the prompt omits critical details (fields, actions, navigation targets), ask concise follow-ups **or** state reasonable defaults explicitly in comments outside the JSON.

2. **Emit a single specification document**  
   - Top-level object: **`version`**, string **`root`** (entry element id), **`elements`** (flat registry), and optional **`state`**.  
   - Ensure every element id used as a key is **unique**.  
   - Use **`type`** values and **`props`** consistent with **`projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`** and **`JsonRenderElementNode`** in **`@ngx-smz/ui-spec`**.

3. **Bindings and actions**  
   - Use **`$state`** / **`$bindState`** only as documented for specs.  
   - Wire **`on`** / actions for submit and navigate where the protocol allows; align with **host integration** expectations in **`projects/ngx-smz-ui-spec-host/docs/host-integration.md`**.

4. **Validate mentally**  
   - Would **`validateUiSpecification`** plausibly accept this document?  
   - Does every **matrix-supported** feature you rely on appear as **supported** in **`specs/230-ui-spec-ui-render/protocol-coverage-matrix.md`**?

5. **Output format**  
   - Provide **valid JSON** in a fenced code block.  
   - Optionally prefix with a one-line summary of assumptions.

## Do not

- Use **`smz.*`** element **`type`** strings in **new** canonical flat specifications — the renderer normalizes **legacy** flat `smz.*` where supported, but **authoring** must use **protocol** names from **`json-render-documentation.md`** (`Page`, `Form`, `Input`, …).  
- Invent **SMZ implementation** type names for **`@ngx-smz/ui-spec`** **public APIs** (this artifact is JSON, but keep **protocol `type`** strings within documented kinds).  
- Promise full renderer behavior for matrix **not supported** rows.  
- Output executable TypeScript **unless** the user explicitly asked for builders — then use the **builder-code** skill instead.

## Related

- **Builder equivalent**: `../builder-code/SKILL.md`
- **Copilot mirror**: `.github/copilot-instructions.md` (section “Spec generation”) and `.github/prompts/ui-spec-spec-generation.prompt.md` (repository root)
