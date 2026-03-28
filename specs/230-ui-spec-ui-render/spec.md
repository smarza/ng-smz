# Feature Specification: JSON-Render product stack (ui-spec + ui-spec-host + ui-spec-render)

**Feature Branch**: `230-ui-spec-ui-render`  
**Created**: 2026-03-25  
**Status**: Draft  
**Input**: User description: Evolve the `@ngx-smz/ui-spec-render` MVP into a production-ready split: `@ngx-smz/ui-spec` (generic json-render contracts and fluent builders whose `Build()` yields a reactive spec representation), **skills for Cursor and GitHub Copilot** for AI-generated specs and for builder code from specs, and a **host-facing** package (`@ngx-smz/ui-spec-host`, replacing the earlier working name `@ngx-smz/ui-spec-host`) that depends on **`@ngx-smz/core`**, **`@ngx-smz/ui-spec`**, and a **render engine** package (`@ngx-smz/ui-spec-render`, replacing the earlier working name `@ngx-smz/ui-spec-render`) to realize the SMZ catalog from any spec that conforms to the same universal json-render protocol as the playground. MVP worked with `login-spec.json` but not `login-spec-playground.json`; product must honor the documented protocol end to end. Consumer workflow: agent generates a spec from a prompt, then generates builder code; developers embed components that pass builder-produced specs into the host renderer.

**Update (2026-03-26 — demo)**: The **ui-spec-ui-render demo** must replace the current **two-pane** layout (static JSON vs. fluent builder side by side) with a **PrimeNG TabView** offering **three tabs**, each with its **own** renderer preview: (1) **static JSON** loaded from an **application asset**; (2) **fluent builder** output; (3) **from API**—same renderer layout as the other tabs, **initially empty** (no specification loaded) until the user uses a **fetch** control to load a specification from HTTP. The repository must include a **minimal .NET 10** HTTP API (**no authentication**) for demo use only, exposing **two** endpoints that return JSON UI specifications: one for a **supplier list** card (rich presentation using **icons** and **colored tags**), and one for a **create supplier** card (**form** only; pretend creation, no persistent backend required for the demo).

**Update (2026-03-26 — architecture)**: The repository MUST standardize on **one generic (protocol) specification model** end to end—**no** separate mandatory “SMZ-only” specification document that mirrors the same tree with SMZ-specific node type names (for example `smz.form`) as a required interchange step. **`@ngx-smz/ui-spec-render`** MUST interpret **generic** protocol kinds and **directly** mount the corresponding **`@ngx-smz/core`** components (for example: a **form** kind maps to the documented SMZ form surface such as `SmzFormGroupComponent`, a **dialog** kind to the documented dialog surface—exact mapping is owned by the **catalog**). **`@ngx-smz/ui-spec-host`** orchestrates **host integration** (canonical specification input, structured validation outcomes, runtime bindings, NGXS-aligned patterns) and **delegates** tree rendering to **`@ngx-smz/ui-spec-render`**. **Package identifiers**: target npm names **`@ngx-smz/ui-spec-host`** and **`@ngx-smz/ui-spec-render`**; workspace folder names and historical imports may lag during migration (**A-011**).

## Clarifications

### Session 2026-03-25

- Q: How should the host-facing renderer treat potentially unsafe content in specs (AI-generated JSON, strings, navigation targets)? → A: **Trusted development-time workflow**: UI specs and builder output are produced **at development time** (skills/agents assist authoring; artifacts are **reviewed and committed** like application code), **not** assembled in **real time** by an LLM in production. **`ui-spec-host`** relies on **protocol validation** plus **`@ngx-smz/core`** component behavior; **no** additional mandatory defensive-sanitization layer is required by this specification. Hosts that load specs from **untrusted** runtime sources MUST apply their own security policies (**A-007**, **FR-017**).
- Q: What accessibility bar applies to screens rendered for supported compositions? → A: **Best-effort** (Option C): **visible labels**, **keyboard-operable** interactive controls, **logical focus order**; **no** formal **WCAG 2.1** Level A or AA conformance claim in this specification (**FR-018**).
- Q: How should user-visible copy work for localization (i18n)? → A: **Option A (now)**: **Literal strings** in the spec; **localization** is a **host** responsibility (e.g. separate specs or build-time strategies per locale). **`ui-spec-host`** is **not** required to provide first-class **message-key** resolution in this specification (**FR-019**). **First-class i18n** (keys, injected dictionaries, or protocol extensions) is **expected to matter in future releases** and MUST be **tracked** for roadmap planning (**A-008**).
- Q: Should this specification set measurable performance targets (max spec size, ms budgets) for the stack? → A: **Option B (qualitative)**: This specification states **intent**—**matrix-supported** screens for **typical** app complexity MUST remain **responsive** to the user (no systematic multi-second freezes attributable solely to **`ui-spec-host`** / **`ui-spec-render`** for reference flows). **Numeric** budgets (element counts, timings, memory) belong in the **technical plan** and CI benchmarks, **not** as hard caps in this document (**FR-020**).
- Q: Should the stack include a mandatory observability contract (hooks, timings, tracing) beyond structured validation errors? → A: **Option A (now)**: **No mandatory** observability API beyond **FR-010** (host-observable structured validation and failure outcomes); hosts instrument via **profiling** and wrappers as needed (**FR-021**). **Optional hooks** (e.g. validation/render timing, tracing integration) are **desirable in future releases** and MUST be **tracked** on the roadmap (**A-009**).

### Session 2026-03-26

- Q: How should the ui-spec-ui-render demo organize static JSON, builder, and API-driven specs? → A: **PrimeNG TabView** with **three tabs**—one tab per mode—each hosting a **separate** renderer preview (**FR-022**, **FR-023**). The API tab starts **without** a loaded spec until the user **fetches** from the demo HTTP service (**FR-023**).
- Q: Where should the HTTP specifications for the API tab come from? → A: A **minimal .NET 10** project **in this repository**, **no authentication**, **two** read endpoints returning JSON UI specifications (**FR-024**): supplier **list** card (icons + colored tags) and **create supplier** **form** card (**FR-024**).

### Session 2026-03-26 (architecture)

- Q: Should there be two canonical specification shapes (generic protocol vs. SMZ-specific node tree)? → A: **No**. **One** generic protocol specification (**FR-025**) is canonical for JSON, playground exports, and `Build()` output. **`@ngx-smz/ui-spec-render`** MUST **not** require a mandatory translation into a parallel SMZ-only node-type vocabulary as a condition of rendering (**FR-025**, **FR-026**).
- Q: Where does “catalog” live? → A: **`@ngx-smz/ui-spec-render`** implements **direct** mapping from **generic** protocol kinds to **`@ngx-smz/core`** components and props. **`@ngx-smz/ui-spec-host`** owns **host** concerns (outcomes, bindings integration, canonical input) and **uses** **`@ngx-smz/ui-spec-render`** for the tree (**FR-005**, **FR-026**).

## Engineering alignment *(workspace)*

When implementation affects **`@ngx-smz/ui-spec`**, **`@ngx-smz/ui-spec-host`**, **`@ngx-smz/ui-spec-render`**, **`@ngx-smz/core`**, **`@ngx-smz/layout`**, or shared workspace TypeScript, specifications and acceptance criteria MUST remain consistent with `.specify/memory/constitution.md`: ESLint zero warnings, TypeScript visibility/return-type/bracing rules, **Vitest** for unit tests, **Playwright** for E2E where user-facing flows are validated, public API documentation, **CHANGELOG.md** updates for user-visible library changes, and CI/path-mapping updates when **demos** or E2E depends on new `dist/` builds (Principle XI). Until the constitution is amended to use the new package names, **`@ngx-smz/ui-spec-render`** / **`@ngx-smz/ui-spec-host`** remain the **current** published identifiers in that document; this feature’s **target** names are **`@ngx-smz/ui-spec-render`** and **`@ngx-smz/ui-spec-host`** (**A-011**).

For the purposes of **Principles I (Library-First), V (Automated Testing—regression prevention), VI (Public API Stability), and VIII (Changelog)** in `.specify/memory/constitution.md`, **`@ngx-smz/ui-spec`**, **`@ngx-smz/ui-spec-host`**, and **`@ngx-smz/ui-spec-render`** are treated as **published workspace libraries** subject to the same expectations as **@ngx-smz/core** and **@ngx-smz/layout** once listed in the constitution; until then, treat them as **in-scope** with the same rigor as the existing json-render MVP package.

**Scope note (`@ngx-smz/core`)**: This feature’s **primary deliverables** are **`ui-spec`**, **`ui-spec-host`**, and **`ui-spec-render`**. Changes to **`@ngx-smz/core`** are **discouraged** as part of the same effort when they would introduce **breaking** or wide API churn (**A-006**). Gaps in **core** discovered during host/render work MUST still be **identified, decided, and logged** so **future** **core** versions can be planned (**FR-016**).

## Alignment with json-render concepts *(schema, catalog, bindings, actions)*

The upstream json-render documentation distinguishes **schema** and **catalog** (see sections **Schemas**, **Catalog**, **Data Binding**, and action-related content in `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md`, or its successor path if relocated): **schema** is the *grammar*—how the JSON (or equivalent value) is structured, including **data binding** syntax and **action format**; **catalog** is the *vocabulary*—which components and actions exist and which props or parameters they accept. This feature adopts that split as follows:

| Concept (documentation) | Role in this product |
|------------------------|----------------------|
| **Schema** (structure + validation rules for specs) | **Normative** definition lives in the workspace **json-render** documentation and is expressed in TypeScript as **contracts** and **builder output** in **`@ngx-smz/ui-spec`**. A JSON file, a playground export, and `Build()` MUST all be **semantically** the same spec when they match that schema (**FR-001**, **FR-003**, **FR-011**, **FR-025**). |
| **Catalog** (components + actions + typed props/params) | **SMZ** realization: which **generic** protocol **kinds** map to which **`@ngx-smz/core`** components and props, and how declared **actions** surface to the host. **`@ngx-smz/ui-spec-render`** owns **direct** catalog implementation (mount SMZ components per kind **without** a mandatory intermediate SMZ-only spec tree—**FR-026**). **`@ngx-smz/ui-spec-host`** owns **host wiring** (outcomes, bindings, canonical input). **Public** names in **`@ngx-smz/ui-spec`** stay **generic** (json-render protocol vocabulary), not SMZ-specific (**FR-004**). |
| **Data binding** | Part of the **schema** as documented (paths, repeats, two-way bindings). **`@ngx-smz/ui-spec`** types and builders must reflect the same binding model; **`@ngx-smz/ui-spec-host`** / **`@ngx-smz/ui-spec-render`** must interpret bindings when rendering so behavior matches the spec. |
| **Action format** | Part of the **schema** as documented (how user interactions are declared). Same split: contracts/builders in **`ui-spec`**, execution and host emission in **`ui-spec-host`** / **`ui-spec-render`** / host. |
| **Custom schemas** | json-render allows alternate grammars; **this product** standardizes on the **workspace-documented** protocol for interchangeability. Extensions or alternate grammars are **out of scope** unless added explicitly to the normative docs and packages (**A-001**). |

**Summary**: **`@ngx-smz/ui-spec`** carries the **schema** layer (what a valid spec *is* and how builders produce it). **`@ngx-smz/ui-spec-render` + `@ngx-smz/core`** realize the **catalog** layer for SMZ (what can be used and how it maps to real components) **directly** from generic kinds. **`@ngx-smz/ui-spec-host`** connects the validated spec and host state to that stack. Validation and structure follow the schema; rendering and capability follow the catalog **without** a required second canonical “SMZ JSON spec” shape (**FR-025**).

### Normative protocol surface *(from `json-render-documentation.md`)*

The workspace documentation describes more than a flat tree: it covers **state** (including JSON Pointer paths), **expression types** (`$state`, `$item`, `$index`, two-way bindings such as `$bindState` / `$bindItem`, **repeat**, **computed** values), **visibility** rules, **watchers** (`watch` and reactions to state), **validation** (built-in and custom validators), **actions** (user `on` vs `watch`-driven), **registry** mapping, and related topics. Those concepts are **part of the normative protocol** for this product (the **document** the stack consumes) unless explicitly deferred in the **coverage matrix** (**FR-012**).

**Streaming (critical scope note)**: Upstream json-render also documents **streaming** (e.g. progressive patches while an LLM responds). That is primarily a **delivery / transport** concern: how **complete spec values** arrive over time. It is **not** the same problem as **schema + catalog + bindings + actions** on a **finished** spec. For this architecture, **`@ngx-smz/ui-spec`** and **`@ngx-smz/ui-spec-host`** / **`@ngx-smz/ui-spec-render`** target **complete, validated spec values** (JSON file, playground export, `Build()` output). A host **may** buffer streamed chunks, merge patches, or call an LLM and only then pass a **complete** spec into the pipeline—**without** requiring first-class streaming support inside these packages (**A-005**). Optional future work (e.g. incremental apply helpers) is **not** part of the core product definition here.

**Gap analysis (important areas to track for the product stack)**:

| Area (documentation) | Risk if omitted in renderer |
|----------------------|----------------------------|
| **State + expressions + repeat** | Static UI only; no real data-driven screens. |
| **Two-way binding** | Forms appear but do not update state. |
| **Actions (`on`) + handlers** | Buttons/controls do nothing. |
| **Watchers** | No cascading updates, broken dependent fields. |
| **Visibility** | Wrong panels shown or logic ignored. |
| **Validation** | Spec declares rules but UI does not enforce them. |
| **Computed** | Props wrong or inconsistent. |

**`@ngx-smz/ui-spec`** MUST model and validate **100%** of the protocol surface in this documentation (including **builders** for every construct the protocol allows), so AI and humans never produce “valid in TypeScript but invalid in spirit” specs. **`@ngx-smz/ui-spec-render`** (and **`@ngx-smz/ui-spec-host`** where host integration applies) MAY implement that surface **incrementally** by **declared** version milestones, but MUST NOT claim a release supports a feature until the matrix says so (**FR-012**, **FR-013**).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Interchangeable specs from JSON, playground, or builders (Priority: P1)

As an application developer, I want any valid screen specification that follows the **documented universal json-render protocol** (including documents produced by the json-render playground style) to be accepted by the rendering stack so that I am not locked to a single authoring path or a non-standard variant.

**Why this priority**: The MVP already showed a gap between a simplified login document and the playground-shaped document; product success requires **one** protocol contract across sources.

**Independent Test**: Given a representative playground-shaped document and a builder-produced value that both conform to the protocol, either can drive the **same** host-facing rendering behavior for an equivalent screen (same structure, labels, and interactions) **using the same host integration**, without a separate “JSON path” vs. “builder path” for behavior.

**Acceptance Scenarios**:

1. **Given** a specification document aligned with the universal json-render protocol as documented for this workspace, **When** the host supplies it to **`@ngx-smz/ui-spec-host`**, **Then** the screen renders according to that specification without requiring ad hoc transforms that exist only for one authoring source.
2. **Given** a specification that matches the protocol but previously failed with the MVP sample path, **When** the product stack validates and renders it, **Then** validation and rendering outcomes are consistent with the documented rules (success shows the UI; invalid specs fail with structured, diagnosable errors on the agreed host-facing channel).
3. **Given** two **semantically equivalent** specifications from different sources (e.g. JSON file vs. `Build()` output from the fluent API), **When** they are supplied as input to the host renderer, **Then** the user-visible structure, copy, interactions, validation, and host outcomes are **indistinguishable** (aside from immaterial representation details such as object identity or stable ordering where the protocol does not define order).

---

### User Story 2 - Generic spec contracts and maintainable builders (Priority: P1)

As a library author or consumer, I want **`@ngx-smz/ui-spec`** to define the **contracts** of what a specification is and to offer **fluent, chain-style builders** that cover **the entire** json-render protocol described in the workspace documentation, so that I can author and maintain screens without hand-editing JSON, while the **names and shapes** stay faithful to the json-render vocabulary (not SMZ component names).

**Why this priority**: Separates **what** is declared from **how** it is rendered; improves human maintainability and AI-generated code alignment.

**Independent Test**: A developer can read builder code and see the same conceptual tree and properties called out in AI-generated UI specifications, and `Build()` yields a reactive specification value suitable for the consuming project’s change-detection expectations.

**Acceptance Scenarios**:

1. **Given** a builder graph composed with the fluent API, **When** the developer calls `Build()`, **Then** the resulting specification value is **semantically equivalent** to a json-render-conformant document for the same screen (node kinds, hierarchy, bindings, and declared actions per protocol).
2. **Given** the public surface of **`@ngx-smz/ui-spec`**, **When** a reviewer inspects package exports, **Then** there are **no** references to SMZ-specific component names; naming follows the **json-render specification vocabulary** documented for this workspace.
3. **Given** a project that depends only on **`@ngx-smz/ui-spec`**, **When** it builds, **Then** it has **no** dependency on other `@ngx-smz/*` packages beyond what the workspace explicitly allows for this package (i.e. **none** from the core/layout/render families).

---

### User Story 3 - SMZ catalog from the generic protocol (Priority: P1)

As an application developer, I want **`@ngx-smz/ui-spec-host`** to depend on **`@ngx-smz/core`**, **`@ngx-smz/ui-spec`**, and **`@ngx-smz/ui-spec-render`** so that **generic** protocol nodes are realized as the **supported SMZ catalog**—**directly** (generic kind → SMZ component), **without** a mandatory intermediate SMZ-only specification tree—and I want the **same** host integration to work **fully** whether I pass a **JSON-backed** protocol spec or the **value from `Build()`**, because those inputs are **the same logical specification** (**FR-025**, **FR-026**).

**Why this priority**: Delivers the product bridge from generic spec to SMZ UI with **one** canonical document model.

**Independent Test**: For a supported composition, rendering the spec shows SMZ controls (not placeholder or unknown widgets) and emits structured host outcomes (submit, navigation intents, validation) per the protocol and existing MVP expectations where they overlap—and **repeating the test** with the **other** equivalent input source (JSON vs. builder output) yields the **same** results.

**Acceptance Scenarios**:

1. **Given** a valid protocol specification that uses only node kinds the product maps to the catalog, **When** the host renders it, **Then** the visible controls correspond to those catalog entries and reflect labels, validation, and disabled/read-only states declared in the spec.
2. **Given** a specification that references an unsupported node kind or catalog mapping, **When** the host applies it, **Then** failure is explicit and diagnosable (no silent blank success).
3. **Given** runtime updates to the specification value, **When** a new valid specification replaces the prior one, **Then** the stack re-validates and updates the UI or surfaces validation errors without requiring the host to destroy the host renderer instance.
4. **Given** **semantically equivalent** payloads representing the same screen—one obtained from **JSON** (or equivalent document) and one from **`Build()`**—**When** each is passed to the **same** **`@ngx-smz/ui-spec-host`** API, **Then** the stack is **fully functional** in both cases: interactive behavior, validation, structured host outcomes, and error handling match **without** requiring the host to use a different component, a different binding, or a source-specific adapter **solely** because the spec came from JSON vs. builder.

---

### User Story 3b - Production interactivity: state, bindings, actions, and NGXS (Priority: P1)

As an application developer using the SMZ stack, I want declarative **one-way and two-way** data bindings and **actions** declared in the spec to connect to **real application state** and **dispatch paths** consistent with **`@ngx-smz/core`** (including **NGXS** stores where that is the established pattern), so that a rendered screen is **not** a non-interactive façade: users can complete real tasks and hosts can react to structured outcomes.

**Why this priority**: A “production-ready” product cannot ship screens that look correct but ignore bindings, block input, or drop actions. The documentation emphasizes state, bindings, and actions as core to Generative UI.

**Independent Test**: For a feature marked **supported** in the coverage matrix for the stack, exercising bindings and actions in a sample integrated with the documented host/state approach updates state and fires the expected host-visible results without requiring parallel imperative UI outside the spec.

**Acceptance Scenarios**:

1. **Given** a spec that declares **read bindings** (`$state` and related expressions as documented), **When** underlying state changes, **Then** the rendered UI reflects those changes for supported constructs.
2. **Given** a spec that declares **two-way bindings** for inputs as documented, **When** the user edits values, **Then** application state (e.g. via NGXS or the documented integration) updates accordingly for supported constructs.
3. **Given** a spec that wires **user actions** (`on`, etc.), **When** the user triggers them, **Then** the host receives structured outcomes or handler dispatch as documented—**not** silent no-ops for features marked supported.
4. **Given** a spec that uses constructs **not** yet supported according to the matrix, **When** the host applies it, **Then** the failure mode is explicit (see **FR-014**); the product MUST NOT present a **misleading** fully drawn interactive screen that **ignores** declared bindings or actions for those constructs.
5. **Given** a supported rendered screen with primary interactive controls, **When** the user operates the reference flow using **only the keyboard**, **Then** they can complete primary actions without blocking defects attributable to the stack (**best-effort** focus order; **not** a formal WCAG conformance claim—**FR-018**).

---

### User Story 4 - Agent skills for spec and builder code generation (Priority: P2)

As a developer using **Cursor** or **GitHub Copilot** (including Copilot Chat / agent-style flows where applicable), I want **two skills** delivered **for each platform**: one that produces **json-render–conformant UI specifications** from natural-language intent using the **universal protocol**, and another that produces **builder code** that mirrors those specifications, so that I can go from prompt → spec → maintainable TypeScript builders in the consumer repo.

**Why this priority**: Encodes the intended workflow and keeps AI output consistent with human-maintained code across the editors and assistants teams adopt.

**Independent Test**: Following the skill instructions for **either** Cursor **or** GitHub Copilot, a user can produce a spec artifact and matching builder scaffolding that compiles in a consumer project layout described by the skill, without hand-translation from an ad hoc JSON dialect.

**Acceptance Scenarios**:

1. **Given** a feature prompt, **When** the **spec-generation skill** is applied in **Cursor** or in **GitHub Copilot** (per that product’s skill or instructions packaging), **Then** the output conforms to the documented json-render protocol and uses the same vocabulary as **`@ngx-smz/ui-spec`** contracts.
2. **Given** an approved specification, **When** the **builder-code skill** is applied in **Cursor** or in **GitHub Copilot**, **Then** the generated code uses the fluent builder patterns exported by **`@ngx-smz/ui-spec`** and is structured so a host component can pass `Build()` output into **`@ngx-smz/ui-spec-host`**.
3. **Given** the two artifacts together, **When** they are integrated as the skills describe, **Then** the end-to-end path from declarative intent to rendered SMZ UI is achievable without undocumented side channels.
4. **Given** repository-published skill artifacts, **When** a reviewer inspects deliverables, **Then** there are **parallel** skill packages (or equivalent) for **Cursor** and **GitHub Copilot**, each covering the same two skills (spec generation, builder code), with any platform-specific differences documented only where the host product requires them.

---

### User Story 5 - Consumer project workflow (Priority: P2)

As a developer in a consumer application, I want a clear workflow—**prompt → spec → builder code → host components using the renderer**—so that teams can repeat the process for new screens.

**Why this priority**: Adoption depends on predictable steps, not one-off demos.

**Independent Test**: Documentation or quickstart for this feature describes the workflow without requiring knowledge of internal MVP shortcuts; a new team member can execute it for a sample screen.

**Acceptance Scenarios**:

1. **Given** the published workflow, **When** a developer follows it for a sample screen, **Then** they produce a rendered screen backed by builder-generated spec data and structured host outcomes for interactions.
2. **Given** the same workflow, **When** the developer updates copy or layout via builders, **Then** they can do so without editing SMZ internals or forking **`@ngx-smz/ui-spec-host`**.

---

### User Story 6 - Tabbed demo: static JSON, builder, and on-demand API specs (Priority: P2)

As a developer evaluating **`@ngx-smz/ui-spec`** and **`@ngx-smz/ui-spec-host`**, I want the **ui-spec-ui-render demo** to present **three** authoring or delivery modes—**static JSON from an asset**, **fluent builder output**, and **specification loaded over HTTP**—each in its **own** tab with a **dedicated** renderer preview, so that I can compare behaviors without a cramped **two-pane** layout and see how **runtime-fetched** specs fit the same renderer model.

**Why this priority**: Clarifies parity across JSON, builders, and **network-delivered** specifications for adoption and support; P2 because core library behavior is covered by P1 stories.

**Independent Test**: Open the demo, switch tabs, and verify each tab shows the correct source (asset JSON, builder-built spec, API-fetched spec after explicit fetch) in a **consistent** renderer shell.

**Acceptance Scenarios**:

1. **Given** the demo page, **When** the user opens the **static JSON** tab, **Then** the renderer shows the specification loaded from the **bundled asset** (no builder, no API) in that tab’s preview area.
2. **Given** the demo page, **When** the user opens the **fluent builder** tab, **Then** the renderer shows the specification produced by the **builder** in that tab’s preview area.
3. **Given** the **API** tab, **When** the page first loads, **Then** **no** specification is applied to the renderer (**empty** or explicitly non-rendering state—**not** a stale spec from another tab).
4. **Given** the **API** tab, **When** the user activates the **fetch** control, **Then** the application retrieves a specification from the demo HTTP service and the **same** renderer preview pattern as the other tabs displays the result (or a **clear** structured error if the response is invalid or the request fails).

---

### User Story 7 - Demo HTTP service for supplier specifications (Priority: P2)

As a maintainer or integrator, I want a **small, local-only** HTTP service **in the repository** that returns **two** sample UI specifications—**supplier list** and **create supplier form**—so the **API** demo tab can fetch **realistic**, **visually rich** protocol documents **without** standing up a full product backend or authentication.

**Why this priority**: Supports **User Story 6** and showcases protocol expressiveness (lists, tags, forms); P2 as a **demo enabler**, not a shipped product API.

**Independent Test**: Run the demo API locally, call each endpoint, and confirm each returns a **valid** json-render–conformant specification that **`@ngx-smz/ui-spec-host`** can apply; visually confirm the **list** endpoint emphasizes **icons** and **colored tags** and the **form** endpoint presents a **create supplier** flow **pretense** (no obligation to persist data).

**Acceptance Scenarios**:

1. **Given** the demo API is running, **When** a client requests the **supplier list** specification endpoint, **Then** the response body is a UI specification for a **card** that includes a **list of suppliers** with **iconography** and **colored tags** as part of the presentation.
2. **Given** the demo API is running, **When** a client requests the **create supplier** specification endpoint, **Then** the response body is a UI specification for a **card** that includes a **form** representing **new supplier** entry (pretend create; **no** authentication and **no** required persistence beyond what the demo needs to illustrate the screen).
3. **Given** the demo page **API** tab, **When** the user fetches from one endpoint and then the other (per product wiring), **Then** the renderer updates to reflect each returned specification without requiring a full page reload.

---

### Edge Cases

- **Protocol version drift**: If the documented json-render protocol gains new node kinds or fields, **`@ngx-smz/ui-spec`** MUST be updated first so contracts and builders still cover **100%** of the normative doc; **`@ngx-smz/ui-spec-render`** / **`@ngx-smz/ui-spec-host`** tracks delivery via the **coverage matrix** (**FR-012**).
- **Renderer lags spec**: **`@ngx-smz/ui-spec-render`** MAY ship **incrementally**, but **`@ngx-smz/ui-spec`** MUST NOT lag the documented protocol (full coverage + builders). Anything not yet implemented MUST appear as **not supported** in the matrix and MUST fail explicitly (**FR-014**), not as a misleading static shell.
- **Invalid or oversized specifications**: Validation must bound work and return structured errors rather than hanging or crashing the host application.
- **Mixed sources**: Combining hand-written JSON, playground exports, and builder output in one product must not require parallel, incompatible validation rules.
- **Equivalent inputs**: JSON (or document) specs and **`Build()`** output that are **semantically the same** must not trigger divergent renderer behavior; the host must not need **two** integration models for the same logical screen.
- **Dual skill formats**: **Cursor** and **GitHub Copilot** use different mechanisms for custom instructions; the same behavioral intent and protocol rules must **not** diverge between platforms unless the host product explicitly cannot represent a capability (in which case the gap must be documented).
- **`@ngx-smz/core` missing capability**: When the protocol or catalog requires a primitive **not** offered by **core** today (component behavior, state hook, token, etc.), the team MUST **not** silently hack around it without a recorded decision: either a **documented workaround** solely inside **`ui-spec-render`** / **`ui-spec-host`** (composition, adapters, host contracts) or a **proposal** to extend **core** in a **future** version, with impact and breaking-change assessment (**FR-016**).
- **Untrusted runtime specs**: If a host loads specs from **untrusted** sources, **security and content policy** are **outside** the default trust model (**A-007**, **FR-017**); the host MUST sanitize, allowlist, or reject before render.
- **Localization**: Per-locale **literals** or **host-controlled state** for strings; **first-class i18n** deferred but **tracked** for future releases (**FR-019**, **A-008**).
- **Demo API unavailable**: If the demo HTTP service is not running or the network request fails, the **API** tab MUST surface a **user-visible failure** (message or structured error region)—not a blank success—and MUST NOT corrupt the other tabs’ state.
- **Invalid API payload**: If the response is not a valid specification, validation MUST follow **FR-010** (structured, host-observable failure); the **API** tab MUST NOT show a misleading fully interactive screen.
- **Concurrent fetch / tab switching**: Fetching in the **API** tab MUST NOT apply a stale response to the wrong tab; results MUST correspond to the **active** fetch intent or be discarded safely.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST define **`@ngx-smz/ui-spec`** as the home for **canonical TypeScript contracts** describing a json-render–conformant UI specification (tree, node kinds, properties, actions, validation, state, expressions, visibility, watchers, and other constructs) aligned with `projects/ngx-smz-ui-spec-render/docs/json-render-documentation.md` (or successor path).
- **FR-002**: **`@ngx-smz/ui-spec`** MUST expose **fluent, chain-oriented builders** that cover **100%** of the normative protocol in that documentation—every construct that can appear in a valid spec MUST be constructible via builders as well as expressible as raw JSON—and whose **`Build()`** returns a **reactive** specification value appropriate for consumers that rely on fine-grained UI updates (**FR-013**).
- **FR-003**: Builder output MUST be **semantically equivalent** to a specification produced from compliant json-render tooling (including playground-shaped documents) for the same logical screen, across the **full** protocol surface defined for **`ui-spec`**.
- **FR-004**: **`@ngx-smz/ui-spec`** MUST NOT take a dependency on any other **`@ngx-smz/*`** package; its public names MUST use **generic json-render vocabulary** (no SMZ catalog or component names in public APIs).
- **FR-005**: **`@ngx-smz/ui-spec-host`** MUST depend on **`@ngx-smz/core`**, **`@ngx-smz/ui-spec`**, and **`@ngx-smz/ui-spec-render`**. It MUST orchestrate **host integration** (canonical specification input per **FR-011**, structured validation outcomes per **FR-010**, runtime state binding and NGXS-aligned integration per **FR-015**) and MUST delegate **tree rendering** to **`@ngx-smz/ui-spec-render`**.
- **FR-026**: **`@ngx-smz/ui-spec-render`** MUST realize supported **generic** protocol kinds by **directly** associating each kind with the corresponding **`@ngx-smz/core`** components and props (catalog). It MUST **not** require a mandatory intermediate specification document whose sole purpose is to rename generic kinds into a parallel SMZ-only node-type vocabulary (for example mapping “form” to `smz.form` as a separate canonical interchange step). Internal implementation details (helpers, private types) do not violate this requirement.
- **FR-006**: The stack MUST accept specifications that conform to the **same universal protocol** as json-render playground exports, subject to supported node kinds and catalog coverage; behavior for unsupported constructs MUST be explicit failure with structured errors.
- **FR-011**: **`@ngx-smz/ui-spec-host`** MUST expose **one** canonical notion of “specification input” aligned with **`@ngx-smz/ui-spec`** contracts. **JSON (or equivalent static) specifications** and values produced by **`Build()`** MUST be **interchangeable**: for **semantically equivalent** payloads, rendering, validation, user-visible behavior, and host-observable outcomes MUST be **the same**; the host MUST NOT be required to use a **different** host component pattern or source-specific adapter **only** because the payload was authored as JSON vs. produced by builders.
- **FR-025**: The **single canonical interchange specification** for this product is the **generic** json-render protocol document modeled by **`@ngx-smz/ui-spec`**. The product MUST **not** treat a second, SMZ-specific JSON tree specification as a **required** hand-off artifact between authoring and rendering for the same logical screen (**FR-026**).
- **FR-007**: The product MUST provide **two skills**—(1) **generate json-render–conformant UI specifications** from prompts using the universal protocol; (2) **generate builder TypeScript** that composes **`@ngx-smz/ui-spec`** builders to match a given specification and wire host components that pass `Build()` output into **`@ngx-smz/ui-spec-host`**—**implemented for both Cursor and GitHub Copilot** as **packaged artifacts** in the repository (e.g. Cursor SKILL-style files **and** Copilot-compatible instructions or prompts, per each platform’s supported format at ship time). The **protocol rules and expected outputs** MUST be the same across platforms; packaging may differ only where the host product requires it.
- **FR-008**: Skills MUST be sufficient for a consumer team to go from **prompt → working rendered screen** in a host project **without** undocumented manual translation steps, for constructs **supported** per the **coverage matrix**, **whether the team uses Cursor or GitHub Copilot**.
- **FR-009**: The workspace MUST include **demonstrable parity**: at least one **playground-style** sample (e.g. the login playground document) and one **builder-generated** sample both render successfully through **`@ngx-smz/ui-spec-host`** with equivalent user-visible outcomes where the protocol defines equivalence and the matrix marks those features **supported**.
- **FR-022**: The **ui-spec-ui-render demo** MUST organize the three modes (**static JSON from an application asset**, **fluent builder**, **HTTP-fetched specification**) using **PrimeNG TabView** with **three tabs**, each tab hosting its **own** renderer preview (no single shared preview forced across modes in a **two-pane**-only layout).
- **FR-023**: The **API** tab MUST use the **same** renderer preview **pattern** as the other tabs but MUST start with **no** specification loaded. The user MUST have an explicit control (e.g. button) to **fetch** a specification from the demo HTTP service; only after a successful fetch (or defined partial success) does the renderer display the returned specification.
- **FR-024**: The repository MUST include a **minimal .NET 10** HTTP API project (**no authentication**) used **only** to serve the demo. It MUST expose **two** HTTP endpoints whose **response bodies** are JSON UI specifications conforming to the normative protocol: **(1)** a **supplier list** card specification that uses **icons** and **colored tags** in the presentation; **(2)** a **create supplier** card specification that presents a **form** pretending to create a new supplier (**no** required persistence or auth beyond illustrating the screen). Local development wiring (ports, CORS if needed) MUST be documented or discoverable so the **demos** app can call the service.
- **FR-010**: Validation failures MUST surface through a **host-observable, structured channel** (not only console logs), and invalid specifications MUST NOT present a falsely successful interactive screen.
- **FR-012**: The product MUST maintain a **versioned protocol coverage matrix** (tracked artifact in the repository, e.g. under the feature docs or package docs) that lists **stack-relevant protocol capabilities** from `json-render-documentation.md` (including but not limited to: state model and JSON Pointer paths, expression types, repeat/lists, one-way and two-way bindings, computed values, visibility, watchers, validation, actions). **Transport-layer streaming** (progressive assembly of spec bytes) is **excluded** from this matrix unless the product explicitly adopts it as a first-class feature (**A-005**). For each listed capability, the matrix MUST record **support status** for **`@ngx-smz/ui-spec-host`** / **`@ngx-smz/ui-spec-render`** (as appropriate) and **target release** when not yet supported. The matrix MUST be updated when the normative doc or implementation changes and MUST drive release planning.
- **FR-013**: **`@ngx-smz/ui-spec`** MUST implement **100%** of the normative **spec document** protocol in workspace documentation (tree, state, expressions, actions, etc.): **TypeScript contracts** MUST validate and model all documented constructs, and **builders** MUST cover the same surface so there is no “protocol-only-in-JSON” escape hatch for standard features. **Wire-level streaming formats** (incremental patches before a complete spec exists) are **not** part of this obligation (**A-005**).
- **FR-014**: For any capability marked **supported** in the coverage matrix, **`@ngx-smz/ui-spec-render`** (and **`@ngx-smz/ui-spec-host`** where integration is required) MUST implement **end-to-end behavior** for declared **data bindings** (one-way and two-way as documented) and **actions** such that screens are **production-usable** (not purely visual). For capabilities marked **not supported**, the stack MUST **fail explicitly** with structured errors (**FR-006**, **FR-010**); it MUST NOT render a screen that **appears** complete while **silently ignoring** bindings, actions, validation, visibility, or watchers declared in the spec.
- **FR-015**: **`@ngx-smz/ui-spec-host`** MUST document and implement a **host integration model** for runtime state and dispatch that aligns with **`@ngx-smz/core`** patterns—including **NGXS** stores where that is the established mechanism—so that bindings and actions can be **hooked** to real application state without ad hoc per-screen glue that bypasses the protocol.
- **FR-016**: The product MUST maintain a **core capability gap log** (tracked artifact in the repository—standalone file or clearly marked section linked from the **protocol coverage matrix** docs) updated **during** host/render development whenever a **gap in `@ngx-smz/core`** is identified. Each entry MUST record at minimum: **what** is missing, **protocol or mapping need** it blocks or complicates, **options** considered (**extend core** vs **work around** using existing **core** surface), **decision** taken, **risk** (including **breaking-change** risk if **core** were to change), and **follow-up** for **future `@ngx-smz/core` releases** when the decision defers work to **core**. This specification does **not** obligate shipping **`@ngx-smz/core`** changes in the same release train as **`ui-spec` / host / render**; the log exists so maintainers have **visibility** to plan **versioning** of **core** separately (**A-006**).
- **FR-017**: The stack MUST **not** be required to implement a **separate** security-sanitization pipeline beyond **schema/protocol validation** and the **security properties** of **SMZ** components in **`@ngx-smz/core`**, for the **intended** workflow where specs are **trusted application data** produced and reviewed **before** deployment (**A-007**). Hosts that load specs from **untrusted** or **runtime** sources (e.g. arbitrary remote JSON) **must** validate and harden inputs **before** passing them to **`@ngx-smz/ui-spec-host`**.
- **FR-018**: For **matrix-supported** compositions, the stack MUST meet a **best-effort** accessibility bar: **visible labels** (or equivalent) for interactive controls, **keyboard operability** for primary interactions, and **logical focus order** without blocking defects for the reference flows. This specification does **not** require a formal **WCAG 2.1** Level A or AA **conformance** claim or audit for outputs.
- **FR-019**: The stack MUST **not** be required to implement **first-class internationalization** (e.g. resolving **message keys** to locale-specific strings inside the renderer) for this specification’s **initial** scope. User-visible copy is carried as **literal** values in the spec (or derived via **data binding** from state the host controls). Hosts **localize** by **supplying** appropriate literals (per-locale specs, generated builders, or **state** shaped for the active locale). **Future** i18n-first behavior is **explicitly anticipated** (**A-008**).
- **FR-020**: **Performance expectations** for **`ui-spec-host`** / **`ui-spec-render`** in this specification are **qualitative** only: for **matrix-supported** reference screens of **typical** complexity, the user experience MUST **not** routinely exhibit **blocking** delays clearly attributable to the stack alone. **Quantitative** limits (maximum nodes, milliseconds to interactive, memory) MUST be defined and maintained in the **implementation plan**, performance tests, and release engineering—not as **fixed numbers** in this feature specification, so targets can evolve with hardware and **`@ngx-smz/core`** changes.
- **FR-021**: The stack MUST **not** be required to expose a **mandatory** observability surface (callbacks for timings, distributed tracing, or metrics emission) in this specification’s **initial** scope beyond what **FR-010** already requires for **structured** validation and failure visibility. **Future** optional observability hooks are **anticipated** and MUST be **tracked** for roadmap planning (**A-009**).
- **FR-027**: The **`demo/ui-spec-demo`** application MUST **not** expose a **standalone** demo route or page whose **sole** purpose is to showcase **`smz-json-renderer`** / **`@ngx-smz/ui-spec-render`** in isolation from **`@ngx-smz/ui-spec-host`**. The **only** integrated demo surface for the ui-spec + host + render stack in this repository MUST be the **ui-spec-ui-render** demo (routes, tabs, and fixtures per **FR-022**–**FR-024**). **Remove** the **`/json-render`** route, **`JsonRenderDemoComponent`**, and related assets and navigation entries; **update** home and sidebar copy so they no longer present a separate “JSON render (login)” product path.
- **FR-028**: **Playwright** configuration and **E2E tests** under **`e2e/`** MUST **not** depend on **`/json-render`** or **`json-render-demo`** test IDs for **merge-blocking** coverage of this feature. **Delete** or **merge** scenarios from **`e2e/json-render-keyboard.spec.ts`**, **`e2e/json-render-actions.spec.ts`**, and **`e2e/json-render-login-layout.spec.ts`** into **`ui-spec-ui-render`**-scoped specs where behavior remains relevant (**keyboard**, **actions**, **layout**). The **`chromium-ui-spec-demo`** project in **`playwright.config.ts`** MUST match **only** **`ui-spec-ui-render`** (and shared helpers), **not** standalone `json-render` filenames.
- **FR-029**: Root **`package.json`** **`scripts`** MUST use names aligned with **`@ngx-smz/ui-spec-host`** and **`@ngx-smz/ui-spec-render`** (see **Workspace integration** below): replace **`json-render`** / **`ui-render`** script tokens with **`ui-spec-render`** / **`ui-spec-host`** when workspace **`angular.json`** project keys and **`ng build`** targets are renamed; until rename lands, scripts MAY keep legacy names **only** if **CHANGELOG** and **quickstart** document the mapping (**A-011**).
- **FR-030**: **`.vscode/tasks.json`** MUST list **`Build ui-spec-render`** and **`Build ui-spec-host`** (or equivalent) instead of **`Build smz-json-render`** / **`Build ui-render`** once **`package.json`** scripts are updated; **`Run Ui Spec Demo`** MUST depend on the renamed build tasks in the same order: **smz-ui**, **smz-ui-layout**, **ui-spec**, **ui-spec-render**, **ui-spec-host**, then API and app.
- **FR-031**: **`.github/workflows/e2e-demos.yml`** (and any other CI workflow that builds path-mapped libraries or runs Playwright against **`ui-spec-demo`**) MUST track **`projects/ngx-smz-ui-spec-render/**`** and **`projects/ngx-smz-ui-spec-host/**`** in **`on.push` / `on.pull_request` `paths`** once folders exist; **`pnpm exec ng build`** lines MUST build **`ngx-smz-ui-spec-render`** and **`ngx-smz-ui-spec-host`** instead of **`ngx-smz-ui-spec-render`** / **`ngx-smz-ui-spec-host`** when **`angular.json`** projects are renamed. **`tsconfig.json`** **`paths`** for **`@ngx-smz/ui-spec-render`** and **`@ngx-smz/ui-spec-host`** MUST stay consistent with **`dist/`** outputs (**Principle XI**).
- **FR-032**: **`demo/ui-spec-demo/tsconfig.app.eslint.json`**, **`tailwind.config.js`** content globs, and any **demo** import paths MUST be updated when library folders or package names change; **`projects/demos/tsconfig.app.eslint.json`** MUST **remove** **`@ngx-smz/ui-spec-render`** path mapping if **`projects/demos`** source contains **no** imports of that package (today: **no** app imports—mapping is **optional** cleanup).

### Key Entities

- **UI specification (protocol)**: A declarative document/value describing a tree of UI nodes, their properties, data bindings, validators, and actions, conforming to the json-render documentation for this workspace. **JSON and `Build()` output** represent the **same** logical specification when they are semantically equivalent. **No second mandatory SMZ-only specification tree** is required for interchange (**FR-025**).
- **Builder graph**: A fluent composition that constructs a **UI specification** value without referencing SMZ implementation types in **`@ngx-smz/ui-spec`** public APIs.
- **Catalog (implementation)**: The responsibility of **`@ngx-smz/ui-spec-render`** to associate **generic** protocol kinds with concrete **`@ngx-smz/core`** components and props **directly** (**FR-026**).
- **Host package**: **`@ngx-smz/ui-spec-host`**—application-facing integration: canonical spec input, structured outcomes, bindings, delegation to **`@ngx-smz/ui-spec-render`**.
- **Host component**: Application-level wrapper that owns navigation, auth, and side effects; receives structured outcomes from interactions (submit, navigate, validation) per protocol.
- **Platform skill bundle**: The pair of **Cursor** and **GitHub Copilot** deliverables for the same logical skill (spec generation or builder code), with identical behavioral intent and **documented** packaging differences only when required by the platform.
- **Demo specification HTTP service**: A **.NET 10** minimal API **in the repository** that returns **two** JSON UI specifications for the **supplier list** and **create supplier** demo screens (**FR-024**); **not** a production backend.
- **Protocol coverage matrix**: The living document that maps **normative protocol features** to **`@ngx-smz/ui-spec-host`** / **`@ngx-smz/ui-spec-render`** support status and planned releases; used to avoid silent gaps and to plan work ahead (**FR-012**).
- **Core capability gap log**: The register of **missing or insufficient `@ngx-smz/core`** capabilities encountered while building the stack, with decisions and **future core** planning notes (**FR-016**).

### Assumptions

- **A-001**: The json-render **documentation in this workspace** is the normative reference for vocabulary and protocol semantics unless superseded by an explicit version note in the same docs.
- **A-002**: The existing **`@ngx-smz/ui-spec-render`** MVP may be **refactored, renamed to `@ngx-smz/ui-spec-render`, split, or superseded** by **`ui-spec` + `ui-spec-host` + `ui-spec-render`**; migration notes will be provided for consumers of the MVP package where breaking changes occur.
- **A-003**: Full **matrix** coverage MAY be reached in **multiple releases**; this specification does not require every protocol feature to be implemented in a single milestone, provided **FR-012**–**FR-015** are satisfied and no **misleading** partial UI is shipped.
- **A-004**: **GitHub Copilot**’s mechanism for custom instructions (e.g. **Instructions**, **prompt files**, or workspace-scoped guidance) may evolve; the product MUST ship **Copilot-compatible** artifacts using the **supported** mechanisms at release time, **without** requiring a specific Copilot sub-feature name to remain stable across the spec’s lifetime.
- **A-005**: **Streaming** of spec content (JSONL patches, incremental UI while the model types) is **out of scope** for the **core** **`ui-spec` / host / render** contract: those packages consume **complete** spec values. Consumers that need chat-style streaming **assemble** a full spec (or replace the spec atomically) **before** calling **`@ngx-smz/ui-spec-host`**; that orchestration lives in the **application** or a future optional adapter, not in the mandatory matrix of **renderer** capabilities. Revisit only if the product explicitly targets **streaming-first** generative UIs as a requirement.
- **A-006**: **`@ngx-smz/core`** SHOULD **not** be modified **as part of this feature’s delivery** in ways that create **avoidable breaking changes** or destabilize existing consumers. When the stack needs something **core** does not provide, **prefer** documented workarounds in **`ui-spec-host`** / **`ui-spec-render`** or deferral of protocol support (matrix) until **core** can evolve in a **planned** major/minor. Proposals to change **core** MUST flow through the **core capability gap log** and **future** **core** roadmaps—not as implicit drive-by edits.
- **A-007**: **Trust model**: Specs and builder-generated code are authored **during development** (with AI assistance), **committed** to source control, and shipped like **trusted** application assets—**not** generated in **real time** in production by an LLM. This specification therefore does **not** treat **untrusted generative** JSON as the default threat model for **`ui-spec-host`**.
- **A-008**: **Internationalization roadmap**: **First-class i18n** (protocol-level message keys, renderer-side locale resolution, or **core**-level integration) is **not** a deliverable of this specification’s **first** milestone but is **important for future releases**. The **protocol coverage matrix**, **core capability gap log**, or an adjacent **roadmap** note MUST record **i18n** as a **planned** evolution so version planning for **`ui-spec`**, **`ui-spec-host`**, **`ui-spec-render`**, and optionally **`@ngx-smz/core`** stays explicit.
- **A-009**: **Observability roadmap**: **Optional** observability hooks (e.g. validation/render lifecycle callbacks, timing spans, integration with tracing) are **not** mandatory in **v1** (**FR-021**) but are **expected to be valuable in future releases**. The same **roadmap** mechanism as **A-008** MUST record **observability** as a **planned** evolution so it is not lost after **FR-010** baseline error surfacing.
- **A-010**: The **.NET 10** demo API (**FR-024**) is a **local development** convenience for the **ui-spec-ui-render** demo; it is **not** a supported production service, **not** a security boundary, and **not** required to persist data beyond illustrating **User Story 7**.
- **A-011**: **Package and folder migration**: Published npm names **`@ngx-smz/ui-spec-host`** and **`@ngx-smz/ui-spec-render`** are the **target** identifiers. Workspace project folders (`ngx-smz-ui-spec-host`, `ngx-smz-ui-spec-render`), `tsconfig` paths, and **ng-smz Constitution** references may still list **`@ngx-smz/ui-spec-host`** / **`@ngx-smz/ui-spec-render`** until a coordinated rename updates them; releases SHOULD document **old → new** names when both coexist.

## Workspace integration *(normative: demos, npm scripts, VS Code tasks, CI)*

This section lists **repository** edits required so **developers and CI** stay aligned with **FR-027**–**FR-032**. **Target** names below assume **`angular.json`** projects and **`dist/`** folders are renamed to match **`@ngx-smz/ui-spec-host`** / **`@ngx-smz/ui-spec-render`**; during transition, keep **legacy** names in sync with **A-011**.

### Demos

| Area | Action |
|------|--------|
| **`demo/ui-spec-demo`** | **Keep** as the **only** Angular app demonstrating **ui-spec + host + render** (**FR-027**). **Remove** lazy route **`path: 'json-render'`** and folder **`src/app/pages/demos/json-render/`** (component **`.ts` / `.html` / `.scss`**). **Update** **`app.routes.ts`**, **`demo-nav.config.ts`** (remove **JSON Render** entry), **`pages/home/home.component.html`** (remove references to standalone json-render packages as a separate demo path). **Retain** **`ui-spec-ui-render`** route and demo. |
| **Assets** | **Remove** **`demo/ui-spec-demo/src/assets/json-render/login-spec.json`** (and the **`json-render`** asset subtree) if **only** used by the deleted demo; if a fixture is still needed for **ui-spec-ui-render** tests, **move** or **duplicate** under a **`ui-spec-ui-render`** or shared **`assets/`** path and update references. |
| **`projects/demos`** (port **4105**) | **Not** part of the ui-spec product demo; it hosts **forms** E2E (`e2e/forms/**`). **Remove** **`@ngx-smz/ui-spec-render`** from **`projects/demos/tsconfig.app.eslint.json`** if no source file imports it (**FR-032**). **Do not** add a json-render-only demo there. |
| **Other apps** (`playground`, `overview`, `pwa-demo`, `docs`) | **No** new json-render-only demo routes required by this feature; **leave** unchanged unless they import removed packages. |

### Root `package.json` scripts *(replace tokens when `angular.json` project keys match)*

| Current script (2026-03) | Target token / command |
|--------------------------|-------------------------|
| `build-watch:json-render` | `build-watch:ui-spec-render` → `ng build ngx-smz-ui-spec-render --watch ...` |
| `build-watch:ui-render` | `build-watch:ui-spec-host` → `ng build ngx-smz-ui-spec-host --watch ...` |
| `test:json-render` / `test:json-render:ci` | `test:ui-spec-render` / `test:ui-spec-render:ci` |
| `test:ui-render` / `test:ui-render:ci` | `test:ui-spec-host` / `test:ui-spec-host:ci` |
| `lint:json-render` | `lint:ui-spec-render` (eslint glob → `projects/ngx-smz-ui-spec-render/src/**/*.ts` or current folder name) |
| `lint:ui-render` | `lint:ui-spec-host` |

**Unchanged** for this feature unless scope changes: `start:demos`, `start:ui-spec-demo`, `build:demos`, `e2e`, `e2e:ci`, `lint:ui-spec-demo`, etc.

### `.vscode/tasks.json`

| Current task label | Target |
|--------------------|--------|
| `Build smz-json-render` | `Build ui-spec-render` → **`npm`** script `build-watch:ui-spec-render` |
| `Build ui-render` | `Build ui-spec-host` → **`npm`** script `build-watch:ui-spec-host` |
| `Run Ui Spec Demo` → `dependsOn` | `[ "Build smz-ui", "Build smz-ui-layout", "Build ui-spec", "Build ui-spec-render", "Build ui-spec-host", "Start: UI spec demo API", "Start: UI spec demo" ]` |

### `playwright.config.ts`

| Setting | Change |
|---------|--------|
| **`projects[].chromium-ui-spec-demo.testMatch`** | **Remove** `json-render` from the regex; use **`/ui-spec-ui-render.*\.spec\.ts$/`** (or equivalent) so **standalone** json-render specs are **not** part of this project (**FR-028**). |
| **`webServer`** | **Keep** both **`start:demos`** (4105) and **`start:ui-spec-demo`** (4106) if **forms** E2E and **ui-spec** E2E both run in **`e2e:ci`**. |

### `.github/workflows/e2e-demos.yml`

| Section | Change |
|---------|--------|
| **`on.push.paths` / `pull_request.paths`** | Replace **`projects/ngx-smz-ui-spec-render/**`** with **`projects/ngx-smz-ui-spec-render/**`**; replace **`projects/ngx-smz-ui-spec-host/**`** with **`projects/ngx-smz-ui-spec-host/**`** when folders exist. **Remove** `projects/demos/**` from triggers **only** if the workflow no longer builds demos—**do not** remove while **`chromium-demos`** E2E remains. |
| **Build libraries step** | `ng build ngx-smz-ui-spec-render` → `ng build ngx-smz-ui-spec-render`; `ng build ngx-smz-ui-spec-host` → `ng build ngx-smz-ui-spec-host`. |

### Root `tsconfig.json` `paths`

| Current path key | Target |
|------------------|--------|
| `@ngx-smz/ui-spec-render` → `./dist/ngx-smz-ui-spec-render` | `@ngx-smz/ui-spec-render` → `./dist/ngx-smz-ui-spec-render` (and mirror **`src`** aliases in eslint tsconfigs) |
| `@ngx-smz/ui-spec-host` → `./dist/ngx-smz-ui-spec-host` | `@ngx-smz/ui-spec-host` → `./dist/ngx-smz-ui-spec-host` |

### `angular.json`

- Rename projects **`ngx-smz-ui-spec-render`** → **`ngx-smz-ui-spec-render`** and **`ngx-smz-ui-spec-host`** → **`ngx-smz-ui-spec-host`** (including **`root`**, **`outputPath` / `dest`**, test targets) so **`ng build`** / **`ng test`** names match **FR-029**–**FR-031**.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: For the reference **playground-style** login document and an **equivalent** builder-produced specification, **100%** of required user-visible elements (structure, labels, primary submit, secondary affordance as declared) match in a side-by-side checklist review.
- **SC-002**: **95%** of developers in a **timed internal walkthrough** (target: under **45 minutes** from zero to first successful render using published **Cursor** and **GitHub Copilot** skills and quickstart) report they could follow the workflow **on the tool they used** without escalation to maintainers.
- **SC-003**: **100%** of protocol validation failures in a curated **negative test set** (malformed tree, unknown kinds, invalid action targets) produce **structured** host-observable errors with enough detail to correct the specification.
- **SC-004**: For supported screens, end users complete primary tasks (e.g. fill required fields, submit, trigger secondary navigation affordance) in **under 2 minutes** in usability-style trials without encountering blocking defects attributable to the stack.
- **SC-005**: The **protocol coverage matrix** is **updated in the same release** whenever **`@ngx-smz/ui-spec-host`** or **`@ngx-smz/ui-spec-render`** gains or defers support for a normative protocol feature, and release notes **link** to it; **100%** of matrix rows have a defined **support status** (no orphaned unknowns) at each ship.
- **SC-006**: For each release that adds or changes host/render behavior, the **core capability gap log** contains **no open items** that lack a **recorded decision** (workaround vs future **core**); new gaps discovered during the release cycle are **logged before ship** when they influenced implementation choices.
- **SC-007**: For at least one **matrix-supported** reference screen per major release, **keyboard-only** exercise of the primary flow completes **without** blocking defects attributable to the stack (aligned with **FR-018** best-effort bar; **not** a WCAG certification).
- **SC-008**: Internal **stakeholder review** of **matrix-supported** reference demos (typical complexity) finds **no** recurring **unacceptable** responsiveness issues **attributed to the host/render stack** (qualitative bar aligned with **FR-020**); **numeric** thresholds remain in the **technical plan**, not this spec.
- **SC-009**: On the **ui-spec-ui-render** demo page, **100%** of checklist steps in a short **review script** pass: **three** tabs are visible (**PrimeNG TabView**); **tab 1** shows asset JSON, **tab 2** shows builder output, **tab 3** starts **empty** then shows content after **fetch**; switching tabs does not cross-contaminate previews.
- **SC-010**: For **both** demo API endpoints (**FR-024**), **100%** of manual or automated **contract checks** confirm the response is a **valid** protocol specification that **`@ngx-smz/ui-spec-host`** accepts for rendering, and a **visual smoke review** confirms the **list** endpoint’s screen uses **icons** and **colored tags** and the **form** endpoint’s screen presents a **create supplier** form **pretense**.
- **SC-011**: After workspace integration (**FR-027**–**FR-032**), **`demo/ui-spec-demo`** has **no** route or navigation entry for a **json-render-only** demo; **CI** **`e2e:ci`** passes with **Playwright** **`chromium-ui-spec-demo`** matching **only** **`ui-spec-ui-render`** specs; root **`package.json`**, **`.vscode/tasks.json`**, **`tsconfig` paths**, **`angular.json`** project names, and **`.github/workflows/e2e-demos.yml`** are **internally consistent** (no stale **`ngx-smz-ui-spec-render`** / **`ngx-smz-ui-spec-host`** identifiers where renames have shipped).
