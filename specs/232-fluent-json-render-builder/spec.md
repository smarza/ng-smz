# Feature Specification: Fluent JsonRender element builder readability

**Feature Branch**: `232-fluent-json-render-builder`  
**Created**: 2026-03-28  
**Status**: Draft  
**Input**: User description: "@projects/ngx-smz-ui-spec/src/lib/builders/json-render-element-builder.ts @demo/ui-spec-demo/src/app/pages/demos/ui-spec-ui-render/build-login-reference-specification.ts Precisamos melhorar a readability dos metodos de builders. Essa especificacao irá revisar e refactorar todo o JsonRenderElementBuilder para ter nomes menos verbosos e preferencialmente utilizando design pattern de fluent builders recomendados pela microsoft (mais parecidos com os utilizados para dotnet). Além de refatorar os builders, precisamos refletir essas alteracoes em todos os lugares consumidores desse builder, por exemplo nos demos. Por fim, revisar a skill que converte spec para builder."

## Engineering alignment *(workspace)*

When implementation affects **@ngx-smz/core**, **@ngx-smz/layout**, **@ngx-smz/ui-spec-render**, or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules, **Vitest** for unit tests, **Playwright** for E2E, public API documentation, **CHANGELOG.md** updates for user-visible library changes, and CI/path-mapping updates when **demos** or E2E depends on new `dist/` builds (Principle XI).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Readable fluent API for screen composition (Priority: P1)

As a developer composing UI specifications with the element builder, I need short, intention-revealing chain methods so I can read and maintain screen-building code quickly without mentally mapping verbose names to behaviors. The type and import already say “JsonRender”; method names do not need to repeat that and should read as plain actions (for example attach, props, visible) for a cleaner scan.

**Why this priority**: The builder is the primary ergonomic surface for programmatic specs; naming directly affects daily productivity and onboarding.

**Independent Test**: Can be validated by reviewing renamed public methods against a short naming convention checklist and by successful composition of a representative screen using only the new names.

**Acceptance Scenarios**:

1. **Given** a developer reads the public fluent API of the element builder, **When** they scan method names for common actions (attach child, set properties, visibility, repetition, bindings), **Then** each name clearly signals one responsibility without redundant wording and without embedding the `JsonRender` token (or equivalent redundant protocol prefix) in the method name itself.
2. **Given** an existing composition flow that was valid before this work, **When** it is expressed with the new method names, **Then** the resulting specification structure and runtime behavior remain equivalent for the same inputs.

---

### User Story 2 - Consumers and demos stay aligned (Priority: P2)

As a maintainer of demos and in-repo examples, I need every usage of the element builder updated so examples teach the current API and the workspace builds and runs cleanly.

**Why this priority**: Misaligned examples confuse adopters and hide regressions.

**Independent Test**: Can be validated by searching the repository for obsolete method names (after migration) and by running the same validation gates used for library changes (build, demos as applicable).

**Acceptance Scenarios**:

1. **Given** in-repo code that constructed trees with the element builder, **When** the public API is renamed, **Then** all such call sites are updated to the new names with no remaining references to the old names in tracked source.
2. **Given** a demo flow that relied on the login reference (or equivalent) composition, **When** the demo is executed, **Then** it still demonstrates the intended screen without manual patches.

---

### User Story 3 - Authoring guidance matches the new API (Priority: P3)

As someone using repository guidance to generate or review builder-style TypeScript from specifications, I need the builder-code skill and related prompts to describe the same method names and patterns as the library so generated snippets are copy-paste compatible.

**Why this priority**: Drift between docs, agents, and code creates rework and bad examples.

**Independent Test**: Can be validated by comparing skill instructions and representative generated snippets against the published builder API after the rename.

**Acceptance Scenarios**:

1. **Given** the builder-code skill and any linked prompts for builder output, **When** they instruct which methods to call for document and element construction, **Then** those names match the refactored public API.
2. **Given** a new screen described at the specification level, **When** builder code is authored following updated guidance, **Then** it requires no manual rename pass solely due to outdated method names in the guidance.

---

### Edge Cases

- External consumers of the package (outside this repository) may need a documented migration list from old to new method names; the specification assumes a version-worthy changelog entry when names break compatibility.
- If any method is intentionally split or merged beyond pure rename, callers that relied on the old shape need an explicit note in migration materials (assumption: prefer additive deprecation only when the team chooses to soften the transition; otherwise a single coordinated rename is acceptable).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The element builder’s public fluent methods MUST use concise, intention-revealing names aligned with a single documented naming convention for fluent builders (short verbs or verb phrases; one chain step per concern). Methods MUST NOT include the `JsonRender` token (or similar redundant stack-specific prefix) in their names—the builder class and module already establish context; repeating it in every call harms readability and MUST be avoided.
- **FR-002**: For each renamed operation, behavior MUST remain equivalent to the prior behavior for the same logical inputs (same resulting specification graph and semantics), unless an explicit exception is documented with migration guidance.
- **FR-003**: All in-repository usages of the element builder MUST be updated to the new API (including demos, tests, and internal examples).
- **FR-004**: The builder-code authoring skill (and any repository prompts that prescribe `JsonRenderElementBuilder` usage) MUST be revised so examples and instructions reference only the new method names and patterns.
- **FR-005**: Public API documentation for the builder MUST describe the new names; any user-visible rename MUST be reflected in the package changelog per workspace quality rules.

### Assumptions

- Renaming is primarily **method-level** on the existing builder class; moving types or changing the document-level builder is out of scope unless required to keep naming coherent (small follow-on edits are acceptable if unavoidable).
- “Enterprise fluent builder” style is interpreted as: short chain steps, imperative verb-first names, minimal redundancy with the type name, consistent ordering of concepts across methods—without mandating a specific foreign ecosystem’s identifiers verbatim.
- Method names prioritize **plain, readable actions** at the call site; there is **no requirement** (and active preference **against**) carrying `JsonRender` or other protocol labels inside each method identifier.

### Key Entities *(include if feature involves data)*

- **Element builder public surface**: The chainable operations used to attach children, set properties, visibility, repetition, watches, and handlers, and to materialize nodes into the flat elements map.
- **Authoring guidance**: Skill text and prompts that tell humans and agents how to emit builder TypeScript for specifications.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: After migration, automated repository checks for affected packages (library build, lint, and existing tests for touched code) complete successfully with no references to superseded public method names in tracked source.
- **SC-002**: At least one representative demo composition path that previously used the builder (e.g. the login reference flow referenced in the input) runs through the same user-visible outcome using only the new API names.
- **SC-003**: Builder-code guidance is internally consistent: a spot check of the updated skill against the public API shows zero mismatched method identifiers.
- **SC-004**: Stakeholders can state in review that method names are shorter or clearer than before for the same operations, and that chains read cleanly without repeated `JsonRender`-style tokens on every step (qualitative gate—document outcome in the plan or PR notes).
