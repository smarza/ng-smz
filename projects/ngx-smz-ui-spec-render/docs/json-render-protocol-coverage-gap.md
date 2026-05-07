# Lacunas de cobertura do protocolo json-render (SMZ) — análise

Este documento compara o conjunto **mínimo** hoje suportado pelo protocolo (`JSON_RENDER_PROTOCOL_ELEMENT_KINDS` em `@ngx-smz/ui-spec`) com o inventário de capacidades em **`@ngx-smz/core`** (pacote npm do código em `projects/ngx-smz-ui`), com **PrimeNG** como stack de UI subjacente, e com **layouts** e **padrões** necessários para um produto final de Generative UI.

### Rastreio incremental (Spec Kit / backlog vivo)

Use **este ficheiro** para marcar o que falta e o que já está feito no eixo **protocolo, kinds, formulários (`SmzControlType`), módulos core, PrimeNG, layouts**. Marque `- [x]` nas listas e atualize tabelas quando uma lacuna for **fechada no código** (idealmente referindo PR ou área).

**Documento irmão:** [catalog-registry-handler-product.md](./catalog-registry-handler-product.md) cobre **catálogo de actions** (incl. **`dispatch`**, `apiCall`, …), **registry**, **handlers**, **host**, **E2E**. Os dois em conjunto são o mapa completo para pedires trabalho ao Spec Kit **em fatias** e ires ticando até fechar.

### Checklist rápido (eixos)

- [ ] **Kinds de protocolo** expandidos ou justificados (§1, §6).
- [ ] **Formulários / `SmzControlType`** priorizados no protocolo ou via `Input` + variantes (§2).
- [ ] **Módulos / superfícies core** com kind ou estratégia declarada (§3).
- [ ] **PrimeNG “de app”** cobertos por kinds ou wrappers (§4.2).
- [ ] **Layouts enterprise** cobertos por kinds ou integração com `smz-layouts` (§5.2).

**Fonte de verdade dos kinds atuais:** `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-protocol-element-kinds.ts`.

**Nota de nomenclatura:** o pacote publicado a partir de `projects/ngx-smz-ui` chama-se **`@ngx-smz/core`** no `package.json`; neste texto usamos “**core**” como sinónimo.

**Coluna «Alinhamento json-render»:** indica se o item tem **alinhamento direto ou forte** com conceitos nomeados ou exemplos em [json-render-documentation.md](./json-render-documentation.md) (json-render genérico). Valores: **Sim** (tipo ou padrão explícito na doc), **Parcial** (mesmo papel, nome/API diferente ou só indirecto), **Não** (sobretudo SMZ/PrimeNG sem contrapartida explícita na doc).

---

## 1. Kinds hoje suportados no protocolo (12)

| Kind | Função típica | Alinhamento json-render |
|------|----------------|-------------------------|
| `Page` | Raiz de ecrã / título | Sim (`Page` nos exemplos) |
| `CenteredContainer` | Contentor centrado | Parcial (contentores centrados aparecem em narrativas; o **nome** `CenteredContainer` é convenção SMZ) |
| `Stack` | Pilha vertical (e síntese de `Form` em certos padrões) | Sim (`Stack` nos exemplos) |
| `Row` | Linha / gap | Sim (`Row` nos exemplos) |
| `Card` | Cartão + heading opcional sintético | Sim (`Card`) |
| `Heading` | Título + subtítulo | Parcial (próximo de blocos de título; a doc usa por vezes `Header` / estruturas de página) |
| `Text` | Texto | Sim (`Text`) |
| `Tag` | Etiqueta | Parcial (`Badge`, tags em exemplos; não o mesmo nome) |
| `Form` | `smz-form-group` + filhos | Sim (formulários e `$bindState` na doc) |
| `Input` | Campo (email/senha mapeados no renderizador) | Parcial (`TextField` / `TextInput` na doc; não discrimina todos os modos) |
| `Checkbox` | Caixa de verificação | Sim (`Checkbox` + `$bindState` em exemplos) |
| `Button` | Ação (submit / primário) | Sim (`Button`, `SubmitButton` em exemplos) |
| `Link` | Ação navigate | Parcial (navegação e `navigate` na doc; `Link` como kind é SMZ) |

Isto cobre apenas uma **fração** dos padrões de aplicação SMZ reais.

---

## 2. Tipos de campo `SmzFormGroup` em `@ngx-smz/core` ainda não modelados no protocolo

O enumerado **`SmzControlType`** e os controlos em `smz-forms` incluem muito além de texto + checkbox.

Referência: `projects/ngx-smz-ui/src/lib/modules/smz-forms/models/control-types.ts` (`SmzControlType` + `SmzControlTypes`).

| # | `SmzControlType` / controlo | Situação no protocolo atual | Alinhamento json-render |
|---|------------------------------|------------------------------|-------------------------|
| 1 | `TEXT` (input texto) | **Coberto**: `Input` + `props.variant` (`text`, `email`, `password`, `tel`, `url`, `search`; omissão → `email` como antes) | Sim (`TextField` / inputs de texto) |
| 2 | `TEXT_AREA` | **Coberto**: kind `TextArea` (`props.rows` opcional) | Sim (área de texto em formulários genéricos) |
| 3 | `TEXT_MASK` / `CONTENT_MASK` | **Coberto**: kinds `MaskInput` (`props.mask`) e `ContentMask` | Parcial (máscaras podem existir em catálogos; não é tipo de primeiro nível na doc base) |
| 4 | `PASSWORD` | **Coberto**: `Input` + `variant` `password` ou legado `props.type` `password` | Sim (campos password em exemplos) |
| 5 | `CHECKBOX` | **Coberto**: kind `Checkbox` (inalterado) | Sim |
| 6 | `CHECKBOX_GROUP` | **Coberto**: kind `CheckboxGroup` + `props.options` (`{ id, name }[]`) | Parcial (grupos de opção; a doc usa mais `Radio` / listas) |
| 7 | `SWITCH` | **Coberto**: kind `Switch` | Sim (`Switch` / `ToggleButton` nos exemplos) |
| 8 | `RADIO` | **Coberto**: kind `RadioGroup` + `props.options` | Sim (grupos de rádio em formulários típicos json-render) |
| 9 | `NUMBER` / `DECIMAL` | **Coberto**: kind `InputNumber` + `props.numberKind` `integer` \| `decimal` (+ `minFractionDigits` / `maxFractionDigits` para decimal); `props.validators.min` / `max` | Sim (validadores `min`/`max`/`numeric` na doc) |
| 10 | `CURRENCY` | **Coberto**: kind `CurrencyInput` | Parcial (`Metric` / formatação; não campo monetário dedicado em todos os exemplos) |
| 11 | `CALENDAR` | **Coberto**: kind `DatePicker` | Sim (datas / calendário em formulários) |
| 12 | `COLOR_PICKER` | **Coberto**: kind `ColorPicker` | Não (pouco presente nos exemplos genéricos da doc) |
| 13 | `DROPDOWN` | **Coberto**: kind `Select` + `props.options` | Sim (`Select` na doc) |
| 14 | `MULTI_SELECT` | **Coberto**: kind `MultiSelect` + `props.options` | Parcial (`Select` multi em catálogos; varia por schema) |
| 15 | `LINKED_DROPDOWN` / `LINKED_MULTISELECT` | **Coberto**: kinds `LinkedSelect` / `LinkedMultiSelect` + `props.dependsOnPropertyName` + `props.options` (`{ parentId, data: { id, name }[] }[]`) | Não (dependências em cadeia — padrão de produto SMZ) |
| 16 | `FILE` | **Coberto**: kind `FileUpload` | Parcial (upload em apps; nem sempre no subset de exemplos mínimos) |
| 17 | `LIST` (lista editável) | **Coberto**: kind `EditableList` | Parcial (listas em UI; não como tipo único na doc base) |
| 18 | `TAG_AREA` / `AUTOCOMPLETE_TAG_AREA` | **Coberto**: kinds `TagArea` e `AutocompleteTagArea` | Parcial (tags / autocomplete em catálogos avançados) |
| 19 | `TREE` (campo árvore) | **Coberto**: kind `TreeSelect` + `props.treeNodes` (nós `TreeNode`-compatíveis) | Parcial (dados hierárquicos; `Tree` como componente de página difere de campo) |
| 20 | `TEXT_BUTTON` | **Coberto**: kind `TextButton` (callback de validação do SMZ preenchido no runtime com no-op declarativo) | Não (padrão SMZ específico) |

**Demonstração agregada (Phase 7 / T066) — smoke completo por kind de campo + `Form` (SmzFormGroup):** `demo/ui-spec-demo` → rota `/protocol-forms`, JSON [`demo/ui-spec-demo/src/assets/ui-spec/protocol-forms-demo.json`](../demo/ui-spec-demo/src/assets/ui-spec/protocol-forms-demo.json), E2E [`e2e/ui-spec-protocol-forms.spec.ts`](../../../e2e/ui-spec-protocol-forms.spec.ts). O JSON inclui **um nó** por kind de protocolo alinhado a `SmzControlType` (incl. `FileUpload`, `EditableList`, `ContentMask`, `LinkedMultiSelect`, `AutocompleteTagArea`, variantes `Input` `tel` / `url` / `search`), props de **`Form`** para o grupo raiz (título, `setLayout`, estilos, `hide`) e `props` de campo comuns (`isDisabled`, `isVisible`, `hideLabel`, `inputStyleClass`) implementados em [`form-factory.ts`](../src/lib/forms/form-factory.ts).

**Fase seguinte (props avançadas por controlo, fora do smoke mínimo):** `visibilityDependsOn` / `visibilityFunction`, tooltips, `advancedSettings` / opções de `List` e `File`, confirmação de password, e restantes ramos de `SmzForm*Builder` — incrementos por família, com a mesma disciplina de validação de protocolo + actualização de `form-factory.ts`.

**Direção de produto:** ou **estender** `Input` com `props.type` / `variant` alinhado a `SmzControlType`, ou **novos kinds** por família (`Select`, `DatePicker`, `FileUpload`, …) para alinhar com json-render e com a documentação genérica (`TextField`, `Select`, … em `json-render-documentation.md`).

---

## 3. Módulos / superfícies SMZ em `@ngx-smz/core` sem kind de protocolo

Exportações agregadas em `projects/ngx-smz-ui/src/public-api.ts` e módulos por área. A tabela lista **áreas** que têm componentes “de produto” mas **não** têm correspondência 1:1 no protocolo flat atual.

| Área (módulo / pasta) | Componente / capacidade principal | Kind / notas | Alinhamento json-render |
|------------------------|----------------------------------|--------------|-------------------------|
| **smz-dialogs** | `DialogService`, dynamic dialog, presets | **Coberto**: kinds `Dialog` / `Modal` (alias → `Dialog`), `props.presetId` alinhado a `SmzPresets`, `p-dialog` no host | Parcial (modais / overlays em narrativas; não um único tipo fixo na doc mínima) |
| **smz-tables** | `TableComponent`, filtros, edição | **Em falta** (`DataTable`, `Table`) | Sim (tabelas e dados tabulares são padrão em exemplos genéricos) |
| **smz-trees** | `TreeComponent`, drag-drop, context menu | **Em falta** (`Tree`) | Parcial (hierarquias; nem sempre árvore completa nos exemplos mínimos) |
| **smz-tree-with-details** | Árvore + painel de detalhe | **Em falta** | Não (padrão de aplicação SMZ) |
| **smz-multi-tables** | Várias tabelas (usa PrimeNG **Tabs**) | **Em falta** | Parcial (vários painéis de dados; **Tabs** como layout não é kind na doc SMZ) |
| **smz-charts** | `ChartComponent` | **Em falta** (`Chart`) | Sim (`Metric` / visualização de métricas na doc) |
| **smz-timeline** | Timeline | **Em falta** | Parcial (linhas do tempo em UIs; não tipo canónico na doc base) |
| **smz-cards** (módulo cards) | Grids / flip cards | **Em falta** (além de `Card` simples) | Parcial (`Card` sim; flip/grid avançado não) |
| **smz-menu** | Menu hierárquico | **Em falta** (`Menu`, `Menubar`) | Parcial (navegação; estrutura depende do catálogo) |
| **smz-side-content** | Drawer lateral | **Em falta** (`Drawer`, `SidePanel`) | Parcial (painéis laterais em apps; nome varia) |
| **smz-dock** | Dock | **Em falta** | Não |
| **smz-layouts** | Shells Hephaestus / Athena / NewAthena, login, tenant | **Parcial**: protocolo tem `Page`/`CenteredContainer`, não o shell completo | Parcial (`Page` + secções; shell de app completo é além da documentação mínima) |
| **smz-toast** / mensagens | Toast | **Em falta** como primitive declarativa (ou só host) | Parcial (`Alert` / feedback; toast como primitive difere) |
| **smz-html-viewer** | HTML seguro | **Em falta** | Parcial (conteúdo rico; muitas vezes fora do núcleo de exemplos) |
| **smz-data-info** | Blocos de informação | **Em falta** | Parcial (blocos informativos genéricos) |
| **smz-info-date** | Datas formatadas | **Em falta** | Parcial (formatação de data em UI) |
| **smz-documents** | Documentos | **Em falta** | Não |
| **smz-export-dialog** | Exportação | **Em falta** | Parcial (`export_data` em **catálogo** de exemplo na doc; não componente visual único) |
| **smz-comments** | Comentários (árvore) | **Em falta** | Não |
| **smz-excels** | Excel | **Em falta** | Não |
| **smz-gauge** | Gauge | **Em falta** | Parcial (indicadores; próximo de `Metric` em espírito) |
| **smz-faqs** | FAQ | **Em falta** | Não |
| **smz-messages** | Mensagens | **Em falta** | Parcial (`Alert`, mensagens de validação na doc) |
| **smz-notifications** | Notificações | **Em falta** | Parcial |
| **smz-access** | Acesso | **Em falta** | Não (domínio SMZ) |
| **smz-viewport** | Viewport | **Em falta** | Não |
| **smz-router-params** | Integração router | Metadados de host, não kind | Parcial (`navigate` / rotas no modelo de ações) |
| **smz-ui-block** | BlockUI | **Em falta** | Não |
| **smz-submit** | Submit dedicado | Parcialmente coberto por `Button` + `action` | Sim (`submit_form` / submissão de formulário na doc de catálogo) |
| **standalones: easy-table** | Tabela “fácil” | **Em falta** | Sim (tabelas de dados) |
| **standalones: smz-drag-drop** | Drag & drop | **Em falta** | Não |
| **standalones: smz-ui-guides** | Guias | **Em falta** | Não |
| **inject-content** | Conteúdo injetado em diálogo | **Em falta** | Parcial (conteúdo dinâmico em modais) |

Esta lista guia **priorização** de novos `type` no protocolo e de mapeamento em `smz-json-node-host` / registry.

---

## 4. PrimeNG: uso no core vs exposição declarativa

`@ngx-smz/core` depende de **PrimeNG** (`primeng` peer). Muitos módulos PrimeNG são **encapsulados** dentro de componentes SMZ (ex.: `TableModule` dentro de `smz-tables`).

### 4.1 PrimeNG já “por baixo” de SMZ (indireto)

Exemplos (não exaustivo): `button`, `inputtext`, `table`, `tree`, `datepicker`, `select`, `multiselect`, `password`, `checkbox`, `textarea`, `toggleswitch`, `inputnumber`, `fileupload`, `colorpicker`, `radiobutton`, `listbox`, `inputmask`, `treeselect`, `tooltip`, `popover`, `message`, `dynamicdialog`, `toast`, `drawer`, `timeline`, `skeleton`, `contextmenu`, `menu`, `iconfield`, `inputicon`, `togglebutton`, `badge`, `selectbutton`, `blockui`, `progressbar`, `panel`, …

O protocolo **não** precisa espelhar cada módulo PrimeNG; precisa de **kinds estáveis** que o renderer mapeie para SMZ, que por sua vez usa PrimeNG.

### 4.2 PrimeNG usado na **app** (ex.: demo) sem wrapper SMZ de primeiro nível no protocolo

| PrimeNG (módulo / padrão) | Onde aparece (exemplo) | Lacuna para produto declarativo | Alinhamento json-render |
|---------------------------|-------------------------|----------------------------------|-------------------------|
| **Tabs** (`primeng/tabs`) | `demo/ui-spec-demo` (abas JSON / Builder / API), `smz-multi-tables`, `overview` | **Kind `Tabs` / `TabView`** (painéis com lazy load, teclado) — hoje as abas são **código Angular**, não spec | Parcial (secções e painéis; a doc nem sempre nomeia `Tabs` como componente único) |
| **Panel** | `overview` (results-table) | **Kind `Panel` / `Fieldset`** se quisermos spec | Parcial (agrupamento visual; `Card` cobre parte do papel) |
| **Accordion** | Comum em apps Prime | **Em falta** no protocolo | Parcial (colapsáveis em UIs; não tipo central na doc mínima) |
| **Stepper / Steps** | Wizards | **Em falta** | Parcial (fluxos multi-passo aparecem em produtos; exemplos genéricos variam) |
| **Splitter** | Layouts complexos | **Em falta** | Não |
| **ScrollPanel / VirtualScroller** | Listas longas | **Em falta** | Não |
| **Paginator** | Lista + páginas | Parcialmente dentro de SMZ Table, não exposto como kind isolado | Parcial (listas paginadas em tabelas/dados) |
| **DataView / OrderList / PickList** | Alguns cenários | **Em falta** | Parcial |
| **Galleria / Image** | Media | **Em falta** | Parcial (`Avatar` na doc; galerias completas não) |
| **Rating / Knob / Slider** | Formulários ricos | **Em falta** | Parcial (sliders em catálogos ricos; não no núcleo mínimo) |
| **Chip / AutoComplete** (se usados fora dos wrappers atuais) | Tags rápidas | Avaliar vs `Tag` + inputs SMZ | Parcial (`Badge` / chips em exemplos) |

**Conclusão:** para **paridade** com ecrãs típicos PrimeNG + SMZ, o protocolo precisa de **kinds de layout e navegação** (tabs, accordion, stepper, splitter) e **kinds de dados** (tabela, árvore, gráfico) mínimos, mesmo que a primeira versão seja “thin wrappers” sobre componentes SMZ existentes.

---

## 5. Layouts: o que já existe no protocolo vs o que um produto final exige

### 5.1 Já no protocolo (base)

- `Page`, `CenteredContainer`, `Stack`, `Row`, `Card` — composição simples.
- **Nota:** `CenteredContainer` no renderizador é um contentor genérico; o nome alinha com apps centrados, não com o **shell** completo da aplicação.

### 5.2 Lacunas comuns em produtos enterprise

| Necessidade | Sugestão de kind / tema | Alinhamento json-render |
|-------------|-------------------------|-------------------------|
| **Shell** (topbar + sidebar + conteúdo) | Integração com `smz-layouts` (Athena / Hephaestus) ou kinds `AppShell`, `SidebarLayout` | Parcial (`Page` + secções; shells completos são além dos exemplos típicos) |
| **Grelha responsiva** | `Grid`, `Column` (a doc json-render genérica menciona `Column`) | Sim (`Column` nos exemplos) |
| **Secções com scroll** | `ScrollRegion` ou props em `Stack` | Parcial |
| **Splitter** | `Splitter` | Não |
| **Tabs** | `Tabs` / `TabPanel` | Parcial |
| **Stepper / wizard** | `Stepper`, `Step` | Parcial |
| **Drawer / overlay** | `Drawer`, `Dialog` | Parcial (overlays/modais na narrativa) |
| **Breadcrumbs** | `Breadcrumb` | Parcial |
| **Toolbar / ações globais** | `Toolbar` | Parcial (`Header` / barras em exemplos de página) |

Estes itens aparecem em **json-render** exemplos genéricos (`Header`, `Hero`, `Footer`, `Column`, …) em `json-render-documentation.md`; o protocolo SMZ ainda **não** os inclui como kinds canónicos.

---

## 6. Alinhamento com `json-render-documentation.md` (exemplos genéricos)

A documentação interna usa tipos de exemplo (**Metric**, **Avatar**, **Alert**, **Select**, **TextField**, **Badge**, **Divider**, …) que **não** existem no protocolo SMZ atual. Para **paridade** com a narrativa json-render e com IA a gerar specs, será necessário:

- [ ] Definir **mapeamento** explícito: tipo genérico json-render → kind SMZ (ou rejeição controlada).
- [ ] Expandir **kinds** ou introduzir **aliases** no validador.
- [ ] Atualizar skills de geração de spec para o subconjunto **realmente** renderizável.

---

## 7. Resumo: três eixos de trabalho

1. **Formulários:** cobrir `SmzControlType` (ou modelo unificado de `Input` + variantes) + validações declarativas.
2. **Componentes SMZ de dados e navegação:** tabela, árvore, gráfico, diálogo, tabs, drawer, etc.
3. **Layouts e PrimeNG “de aplicação”:** tabs, painéis, steppers, splitters — hoje sobretudo **código**, não spec.

---

## 8. Referências de código

| Recurso | Caminho |
|---------|---------|
| Kinds canónicos | `projects/ngx-smz-ui-spec/src/lib/catalog/json-render-protocol-element-kinds.ts` |
| `SmzControlType` | `projects/ngx-smz-ui/src/lib/modules/smz-forms/models/control-types.ts` |
| Exportações core | `projects/ngx-smz-ui/src/public-api.ts` |
| Registry de categorias do renderer | `projects/ngx-smz-ui-spec-render/src/lib/registry/node-registry.ts` |
| Roadmap produto (catálogo / registry / E2E / **`dispatch`**) | [catalog-registry-handler-product.md](./catalog-registry-handler-product.md) |

---

*Documento de análise e **backlog rastreável**; atualizar quando novos kinds forem acrescentados ao protocolo ou quando fechar lacunas com o documento irmão.*
