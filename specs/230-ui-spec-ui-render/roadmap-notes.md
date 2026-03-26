# Roadmap notes: i18n and observability

**Feature**: JSON-Render product stack (`@ngx-smz/ui-spec` + `@ngx-smz/ui-spec-host`)

## Internationalization (**A-008**, **FR-019**)

- **Current**: User-visible strings are **literals** in the specification or values supplied via **state** and bindings the host controls; hosts localize by providing locale-appropriate data or specs.
- **Future**: First-class **message keys** resolved inside **`@ngx-smz/ui-spec-host`** (or a dedicated i18n layer) is **not** required in the initial scope; when adopted, update **`protocol-coverage-matrix.md`** and consumer **`quickstart.md`** accordingly.

## Observability hooks (**A-009**, **FR-021**)

- **Current**: **FR-010** requires structured validation and failure visibility on the host channel; no mandatory timing/metrics/tracing API on the renderer.
- **Future**: Optional callbacks or telemetry hooks for benchmarks and production diagnostics—define in implementation plans and CI; **not** fixed numeric caps in the feature spec (**FR-020**).
