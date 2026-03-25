# Quickstart: JSON-Render product stack (ui-spec + ui-render)

**Branch**: `230-ui-spec-ui-render` | **Spec**: `spec.md`

High-level workflow for consumer teams: **prompt → spec → builder code → host components using the renderer** (User Story 5, **SC-002**).

---

## Prerequisites

- Workspace or consumer app on **Angular ^21** aligned with this repo.
- **`@ngx-smz/core`** (`ngx-smz-ui` build output) available for **`@ngx-smz/ui-render`**.
- Local development: root `tsconfig` path mappings to `dist/<library>`; run **`ng build`** for each path-mapped library in **dependency order** before `ng serve` or Playwright (Constitution **Principle XI**).

**Build order (conceptual)**:

1. `ngx-smz-ui` (**@ngx-smz/core**)
2. `ngx-smz-ui-layout` if required by demos or core
3. **`ngx-smz-ui-spec`** (**@ngx-smz/ui-spec**) — no other `@ngx-smz/*` deps except allowed peers
4. **`ngx-smz-ui-render`** (**@ngx-smz/ui-render**) — depends on core + ui-spec
5. `ngx-smz-json-render` during migration, if still used

CI: when adding new path-mapped packages consumed by **demos**, update **`.github/workflows/e2e-demos.yml`** build steps and `paths:` filters.

---

## Workflow

1. **Author or generate a spec**  
   Use AI skills (Cursor + Copilot) or hand-write JSON that conforms to `projects/ngx-smz-json-render/docs/json-render-documentation.md` and **`@ngx-smz/ui-spec`** types.

2. **Optional: maintain with builders**  
   Compose **`@ngx-smz/ui-spec`** fluent builders; call **`Build()`** to obtain the reactive spec value.

3. **Host**  
   Pass the spec into **`@ngx-smz/ui-render`** (single entry point for JSON **or** builder output—**FR-011**).

4. **Wire state and actions**  
   Follow the documented **host integration model** (**FR-015**): NGXS or other state aligned with **`@ngx-smz/core`** patterns.

5. **Handle outcomes**  
   Subscribe to the **structured channel** for validation errors and interaction outcomes (**FR-010**); see `contracts/renderer-host-channel.md`.

---

## Parity checks

- Compare **playground-style** JSON and **builder** output for the same screen (login reference: **FR-009**, **SC-001**).
- Consult the **protocol coverage matrix** for what is **supported** vs **explicit failure** in the current **ui-render** release.

---

## Skills

Use repository-published **Cursor** and **GitHub Copilot** skill artifacts (**FR-007**): one skill for **spec generation**, one for **builder code**—same rules, platform-specific packaging only when required.

| Platform | Spec generation | Builder code | Parity notes |
|----------|-------------------|--------------|--------------|
| **Cursor** (SKILL-style) | `projects/ngx-smz-ui-spec/docs/references/skills/spec-generation/SKILL.md` | `projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md` | Shared rules: `projects/ngx-smz-ui-spec/docs/references/skills/_shared/protocol-rules.md` |
| **GitHub Copilot** | `.github/copilot-instructions.md` (section **Spec generation**); `.github/prompts/ui-spec-spec-generation.prompt.md` | `.github/copilot-instructions.md` (section **Builder code**); `.github/prompts/ui-spec-builder-code.prompt.md` | `specs/230-ui-spec-ui-render/skills-parity.md` |

---

## Where to look next

| Topic | Location |
|--------|----------|
| Protocol details | `projects/ngx-smz-json-render/docs/json-render-documentation.md` |
| Entities & rules | `data-model.md` |
| Design decisions | `research.md` |
| Implementation tasks | `tasks.md` (from `/speckit.tasks`, not created by `/speckit.plan`) |
| Cursor vs Copilot skills | `skills-parity.md` |
