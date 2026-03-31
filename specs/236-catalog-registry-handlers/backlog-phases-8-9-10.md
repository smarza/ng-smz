---
description: "Backlog Speckit — Phases 8–10 (§3 módulos core, §4.2 PrimeNG app, §5.2 layouts enterprise)"
---

# Backlog: Phases 8, 9 e 10

**Origem**: [tasks.md](./tasks.md) — Phase 8 (T067–T098), Phase 9 (T099–T109), Phase 10 (T110–T118).  
**Objetivo**: Implementação futura **uma a uma** (ex.: Speckit), com critérios repetíveis por item.

## Critérios por backlog item (Definition of Done)

Para **cada** linha abaixo, o trabalho considera-se completo quando existem, no mínimo:

1. **Catálogo e protocolo** — kind(s) e contrato de props no catálogo (`json-render-protocol-element-kinds.ts` e tipos em `json-render-element.types.ts` conforme aplicável), validação em `validate-json-render-protocol.ts` / `validate-catalog-actions.ts` onde couber.
2. **Implementação de render** — caminho real no renderer (`build-protocol-render-tree.ts`, `node-registry.ts`, `smz-json-node-host.component.ts`, etc., conforme a tarefa original).
3. **Demo** — rota/página ou JSON em `demo/ui-spec-demo/` com `data-testid` estáveis, demonstrando o comportamento do kind.
4. **Testes E2E** — spec Playwright dedicado ou cenário na matriz existente, cobrindo o fluxo da demo (alinhado a US3 / SC-001).
5. **CI** — atualizar [`.github/workflows/e2e-demos.yml`](../../.github/workflows/e2e-demos.yml) quando novos `dist/` ou entrypoints forem necessários (Principle XI).

**Nota `smz-dialog` (T067)**: está marcado como feito em [tasks.md](./tasks.md), mas **permanece neste backlog** até cumprir os mesmos critérios (ajustes de implementação, demo dedicada, E2E).

**Restrições**: `@ngx-smz/ui-spec` não adiciona imports de outras libs do workspace (Principle XIII). Unitários Vitest onde fizer sentido alinhado à constituição do repositório.

---

## Phase 8 — §3 Módulos / superfícies `@ngx-smz/core`

| ID | Âncora §3 | Backlog item |
|----|-----------|----------------|
| T067 | `smz-dialogs` | **Dialog / Modal** — kind `Dialog`/`Modal` + serviço / presets *(reaberto: ajustes + demo + E2E)* |
| T068 | `smz-tables` | **Table / DataTable** — `smz-tables` em `node-registry.ts` |
| T069 | `smz-trees` | **Árvore de dados** — kind em `build-protocol-render-tree.ts` |
| T070 | `smz-tree-with-details` | **Árvore + detalhe** — nós em `nodes/` |
| T071 | `smz-multi-tables` | **Multi-tabelas / tabs internas** — `build-protocol-render-tree.ts` |
| T072 | `smz-charts` | **Chart** — `node-registry.ts` |
| T073 | `smz-timeline` | **Timeline** — `nodes/` |
| T074 | `smz-cards` | **Cards (grids/flip)** — além de `Card` — `build-protocol-render-tree.ts` |
| T075 | `smz-menu` | **Menu / Menubar** — `nodes/` |
| T076 | `smz-side-content` | **Drawer / SidePanel** — `smz-json-node-host.component.ts` |
| T077 | `smz-dock` | **Dock** — kind ou exclusão em `spec.md` |
| T078 | `smz-layouts` | **Shell Athena/Hephaestus / AppShell** — `build-protocol-render-tree.ts` |
| T079 | `smz-toast` | **Toast / mensagens** — primitiva ou política host em `host-integration.md` |
| T080 | `smz-html-viewer` | **HtmlViewer** — `nodes/` |
| T081 | `smz-data-info` | **DataInfo** — `nodes/` |
| T082 | `smz-info-date` | **InfoDate** — kind ou props em tipos |
| T083 | `smz-documents` | **Documents** — kind ou exclusão documentada |
| T084 | `smz-export-dialog` | **Export dialog** — ligação `export_data` + UI em demo |
| T085 | `smz-comments` | **Comments** — kind ou exclusão documentada |
| T086 | `smz-excels` | **Excel** — kind ou exclusão documentada |
| T087 | `smz-gauge` | **Gauge** — `nodes/` |
| T088 | `smz-faqs` | **Faq** — kind ou exclusão documentada |
| T089 | `smz-messages` | **Messages / Alert** — `nodes/` |
| T090 | `smz-notifications` | **Notifications** — kind ou política host |
| T091 | `smz-access` | **Access** — exclusão ou kind domínio em `spec.md` |
| T092 | `smz-viewport` | **Viewport** — exclusão ou metadado host |
| T093 | `smz-ui-block` | **BlockUi** — kind / estado |
| T094 | `smz-submit` | **Submit** — alinhar com `submit_form` em `build-protocol-render-tree.ts` |
| T095 | standalones `easy-table` | **easy-table** — kind ou wrapper em `node-registry.ts` |
| T096 | `smz-drag-drop` | **DragDrop** — kind ou exclusão documentada |
| T097 | `smz-ui-guides` | **Guide** — exclusão ou kind |
| T098 | `inject-content` | **Inject content** — conteúdo dinâmico em diálogo — `ui-declarative-renderer.component.ts` (se aplicável) |

---

## Phase 9 — §4.2 PrimeNG “de app” (sem wrapper SMZ de primeiro nível)

| ID | Âncora §4.2 | Backlog item |
|----|-------------|----------------|
| T099 | `Tabs` | **Tabs / TabView** — completar lazy/teclado; coerência com Phase 10 (T114) |
| T100 | `Panel` / `Fieldset` | **Panel** — `json-render-protocol-element-kinds.ts` |
| T101 | `Accordion` | **Accordion** — `nodes/` |
| T102 | `Stepper` / `Steps` | **Stepper / Step** — `build-protocol-render-tree.ts` (coerência T115) |
| T103 | `Splitter` | **Splitter** — `nodes/` (coerência T113) |
| T104 | `ScrollPanel` / `VirtualScroller` | **ScrollRegion** ou props em tipos |
| T105 | `Paginator` | **Paginator** — declarativo isolado ou via `Table` |
| T106 | `DataView` / `OrderList` / `PickList` | **DataView / listas** — kinds ou exclusão em `spec.md` |
| T107 | `Galleria` / `Image` | **Image / Gallery** — `nodes/` |
| T108 | `Rating` / `Knob` / `Slider` | **Controles ricos** — `smz-json-node-host.component.ts` |
| T109 | `Chip` / `AutoComplete` | **Chip / AutoComplete** — alinhar Tag + Input; notas no gap doc |

---

## Phase 10 — §5.2 Layouts enterprise

| ID | Âncora §5.2 | Backlog item |
|----|-------------|----------------|
| T110 | Shell | **AppShell / SidebarLayout** ou `smz-layouts` — `build-protocol-render-tree.ts` (liga T078) |
| T111 | Grelha / `Column` | **Grid / Column** — `json-render-protocol-element-kinds.ts` |
| T112 | Secções com scroll | **Scroll** — `ScrollRegion` ou props `Stack` em tipos (liga T104) |
| T113 | `Splitter` | **Splitter canónico** — uma implementação em `nodes/` (deduplicar T103) |
| T114 | `Tabs` / `TabPanel` | **Tabs** — coerência com T099 |
| T115 | `Stepper` / wizard | **Stepper** — coerência com T102 |
| T116 | `Drawer` / overlay | **Decisão produto** §5.12.3 + alinhar T076 / overlay; coordenar T113 |
| T117 | `Breadcrumb` | **Breadcrumb** — `nodes/` |
| T118 | `Toolbar` | **Toolbar** — `nodes/` |

---

## Resumo numérico

| Phase | Intervalo de IDs | Itens |
|-------|-------------------|------:|
| 8 | T067–T098 | 32 |
| 9 | T099–T109 | 11 |
| 10 | T110–T118 | 9 |
| **Total** | | **52** |

Itens com **exclusão documentada** (T077, T083, T085, T086, T088, T091, T092, T096, T097, T106) ainda exigem **catálogo + docs + validador** (rejeição ou aviso estável) e, quando houver demo de “não suportado”, E2E opcional conforme decisão de produto.

---

## Dependências (ordem sugerida)

- [tasks.md](./tasks.md) — Phase 8 depende da Phase 7; Phase 9 sobrepõe Phase 8 (Tabs, Splitter); Phase 10 depende da Phase 9 para não duplicar Tabs/Stepper/Splitter; **T116** deve fechar suposições em `catalog-registry-handler-product.md` antes do freeze v1 do catálogo.

## Ligação Speckit

Cada linha deste ficheiro pode gerar um **pacote Speckit** com: requisitos (task ID + gap doc §), critérios de aceitação (secção “Definition of Done”), ficheiros-alvo copiados de [tasks.md](./tasks.md), e verificação final contra matriz em `catalog-registry-handler-product.md` §8.2 e `json-render-protocol-coverage-gap.md`.
