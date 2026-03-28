# Skills parity: Cursor vs GitHub Copilot (User Story 4)

**Purpose**: Trace **identical behavioral rules** for the two logical skills (**spec generation**, **builder code**) across **Cursor** and **GitHub Copilot** packaging (**FR-007**, acceptance scenario 4).

## Canonical behavior

| Skill | Behavioral source of truth |
|----------|-----------------------------|
| Shared protocol rules | `projects/ngx-smz-ui-spec/docs/references/skills/_shared/protocol-rules.md` |
| Spec generation | `projects/ngx-smz-ui-spec/docs/references/skills/spec-generation/SKILL.md` |
| Builder code | `projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md` |

All three files define **what** must be produced and **which** normative docs apply. **Copilot** artifacts below **mirror** these rules; they do not introduce alternate protocol semantics.

## Cursor packaging

| Artifact | Path | Notes |
|----------|------|--------|
| Spec generation skill | `projects/ngx-smz-ui-spec/docs/references/skills/spec-generation/SKILL.md` | Cursor SKILL-style (`SKILL.md` + YAML frontmatter). Install by copying or symlinking into a Cursor skills directory (e.g. `.cursor/skills/`) or opening from the repo. |
| Builder code skill | `projects/ngx-smz-ui-spec/docs/references/skills/builder-code/SKILL.md` | Same as above. |

**Intentional difference**: Cursor discovers skills via **`SKILL.md`** in skill folders; paths are **repository-relative** from the repo root.

## GitHub Copilot packaging

| Artifact | Path | Notes |
|----------|------|--------|
| Repository instructions | `.github/copilot-instructions.md` | Two sections (**Spec generation**, **Builder code**) with the same obligations as the Cursor skills; links to `protocol-rules.md` and Cursor paths for reviewers. |
| Prompt files | `.github/prompts/ui-spec-spec-generation.prompt.md` | Short, invokable prompt; title/description frontmatter where supported. |
| Prompt files | `.github/prompts/ui-spec-builder-code.prompt.md` | Same for builder + host wiring. |

**Intentional differences (host product only)**:

- **Single instruction file** (`.github/copilot-instructions.md`) is the standard GitHub Copilot repository custom-instructions entry point; both skills are **sections** in that file instead of two separate `SKILL.md` roots.
- **Prompt files** exist for Copilot **prompt-library** / manual invocation workflows; they **abbreviate** the Cursor skills and point to **`protocol-rules.md`** for full rules.
- Copilot may **inline** linked markdown depending on client; the **sections** in `copilot-instructions.md` duplicate the minimum contract so behavior is visible without following links.

## Reviewer checklist

- [ ] **protocol-rules.md** is referenced by **both** Cursor skills and **Copilot** instructions/prompts.
- [ ] Spec **JSON** and **builder** instructions both require **`JsonRenderNestedSpecificationDocument`** / nested node shapes and **matrix** alignment.
- [ ] No Copilot-only vocabulary contradicts **FR-004** or **FR-011**.
