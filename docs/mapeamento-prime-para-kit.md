# Mapeamento: componentes PrimeNG → `@ngx-smz/ui-kit` / `@ngx-smz/core`

Referência para migrar templates que usavam PrimeNG direto. Exemplos vivos: páginas `/ui-kit` e `/ui-kit-extras` do app `demos`.

Regras gerais: `pTemplate="x"` → `smzTemplate="x"`; outputs perdem o prefixo `on` (`onNodeSelect` → `nodeSelect`); estilo só por Tailwind/tokens `--smz-*`.

| PrimeNG | Substituto | Observações |
|---|---|---|
| `p-table` + `pSortableColumn`, `p-sortIcon`, `pSelectableRow`, `pEditableColumn`, `p-tableCheckbox`, `p-tableHeaderCheckbox`, `pRowToggler`, `p-columnFilter`, `pTemplate` | `TableModule` do `@ngx-smz/core` (fork, **mesmos seletores `p-*`**) | Importar `TableModule` (agora exportado). `pTemplate` → `smzTemplate` (`SmzTemplateDirective` já é reexportada pelo módulo). Visual vem de `ui-table.css` (tokens do kit). |
| `p-treeTable` + `pTemplate`, `ttRow`, `p-treeTableToggler`, `p-treeTableCheckbox` | `ui-tree-table` (`SMZ_TREE_TABLE`) | `[ttRow]="rowNode"` → `<tr [smzTtRow]="rowNode">`; `p-treeTableToggler [rowNode]` → `<ui-tree-table-toggler [rowNode]>`; `p-treeTableCheckbox [value]="rowNode"` → `<ui-tree-table-checkbox [value]>`; `p-treeTableHeaderCheckbox` → `<ui-tree-table-header-checkbox>`; `ttSortableColumn` → `[smzTtSortableColumn]="'campo'"` + `<ui-tree-table-sort-icon field>`. Templates: `header`, `body`, `caption`, `footer`, `emptymessage`, `summary`. Seleção: `single`/`multiple`/`checkbox` (`[(selection)]`, `partialSelected` nos nós). Paginação opcional (`[paginator]`, `[(rows)]`, `[(first)]`) sobre os nós raiz. |
| `p-card` | `ui-card` | `header`/`subheader` (texto) ou templates `header`, `title`, `subtitle`, `footer`; conteúdo = corpo. |
| `p-panel` | `ui-panel` | `header`, `toggleable`, `[(collapsed)]`; templates `header`, `icons`, `footer`; eventos `beforeToggle`/`afterToggle`. |
| `p-floatlabel` | `ui-float-label` | `variant="over|in|on"`; `<label>` projetado. Detecta valor em `input`/`textarea` e nos selects do kit; `[filled]` força. |
| `p-chart` | `smz-ui-chart` (core, `SmzChartModule`) | `[type]`, `[data]`, `[options]`, `[width]`, `[height]`, `[plugins]`, `[responsive]`; eventos `(chartClick)` / `(chartHover)` (Prime: `onDataSelect`). Chart.js já é dependência da core. |
| `p-splitter` + `p-splitterPanel` | `ui-splitter` + `ui-splitter-panel` | `layout`, `[panelSizes]`, `[minSizes]` (ou `size`/`minSize` por painel), `(resizeEnd)`; divisória com teclado. |
| `p-fileupload` | `ui-file-upload` | Seleção + arrastar/soltar + lista (`accept`, `multiple`, `maxFileSize`, `(selected)`, `(removed)`, `(rejected)`, `clear()`). **Sem upload automático**: enviar via `HttpClient` no handler de `(selected)`. O `smz-file-upload` da core é só para formulários de builders. |
| `p-confirmdialog` + `ConfirmationService` | `SmzConfirmationService` | `confirm({ message, header, icon, acceptLabel, rejectLabel, acceptSeverity, accept, reject })`. **Remover `<p-confirmdialog>` do template** (não há componente a declarar) e `ConfirmationService` dos providers. |
| `p-progressspinner` | `ui-progress-spinner` | Tamanho por classe (`class="h-12 w-12"`), cor por `text-*`; `strokeWidth`. |
| `p-tree` | `ui-tree` | `[value]`, `selectionMode` (`single`/`multiple`/`checkbox`), `[(selection)]`, `filter`, `[loading]`. Outputs: `onNodeSelect`→`(nodeSelect)`, `onNodeUnselect`→`(nodeUnselect)`, `onNodeExpand`→`(nodeExpand)`, `onNodeCollapse`→`(nodeCollapse)`, `onNodeContextMenuSelect`→`(nodeContextMenuSelect)`, `onNodeDrop`→`(nodeDrop)`. Tipo `TreeNode` → `SmzUiTreeNode`. |
| `p-select` / `p-multiselect` com `pTemplate="item"`, `selectedItem`, `selectedItems` | `ui-select` / `ui-multi-select` | `smzTemplate="item"` (linha da lista; `let-item`), `smzTemplate="selectedItem"` (valor exibido no campo do `ui-select`; `let-item`) e `smzTemplate="selectedItems"` (valor exibido no `ui-multi-select`; `let-values` = valores selecionados). Sem template, vale o `optionLabel`. |
