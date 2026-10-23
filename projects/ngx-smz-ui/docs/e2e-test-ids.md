# IDs de teste E2E — diálogos e tabelas

Contrato de `data-testid` hierárquicos expostos por **`@ngx-smz/core` ≥ 21.6.0**. Destinado a desenvolvedores e agentes de AI que instrumentam apps Angular e escrevem testes E2E (Playwright, Cypress ou Playwright .NET).

Formulários já usam o mesmo atributo via `withFormTestId` (raiz do `<form>`). Este documento cobre **diálogos** e **tabelas**.

## Pré-requisito

- Pacote **`@ngx-smz/core` ≥ 21.6.0**.
- A feature é **opt-in**. Sem root id (ou string em branco), os helpers retornam `null` e os templates **omitam** `data-testid`. A UI permanece inalterada.

## Princípio

Um único id estável no builder gera uma árvore de ids derivados:

```text
{root}
{root}-{suffix}
```

Exemplos: `order-edit`, `order-edit-confirm`, `products-row-notebook-pro`, `products-cell-notebook-pro-name`.

O atributo DOM é sempre **`data-testid`** (não `data-test-id`). Em Playwright: `page.getByTestId('...')`.

## Convenção de nomes

- Use **kebab-case** ASCII (`change-request-creation`, `products`).
- Prefixe com a **feature**, não com o label visível ou o idioma da UI (`order-edit`, não `editar-pedido` nem `CONFIRMAR`).
- O root deve ser único na tela (várias tabelas/diálogos abertos ao mesmo tempo não podem compartilhar o mesmo root).
- Não use espaços, acentos ou pontuação no root. O slug automático só se aplica a **fallbacks** de botões custom/caption.

## Como identificar no DOM

1. Abra a tela com o diálogo/tabela instrumentado.
2. No DevTools, busque `[data-testid]` ou o root que você passou no builder.
3. Confirme o padrão `{root}-{suffix}` nos filhos (confirm, search, row, cell).
4. Monte o locator a partir do **root conhecido no código**, não copiando ids gerados por índice de linha.

Helpers públicos (importáveis de `@ngx-smz/core`):

| Função | Papel |
|--------|--------|
| `buildSmzDialogTestId(root, suffix?)` | `{root}` ou `{root}-{suffix}`; `null` se root vazio |
| `slugSmzDialogTestIdKey(value)` | `CLOSE IF VALID` → `close-if-valid` |
| `buildSmzDialogCustomButtonTestId(root, button)` | `{root}-custom-{testId\|\|slug(name)}` |
| `buildSmzDialogTopbarButtonTestId(root, button, index)` | `{root}-topbar-{testId\|\|index}` |
| `buildSmzTableTestId(root, suffix?)` | igual ao diálogo, para tabelas |
| `slugSmzTableTestIdKey(value)` | mesmas regras de slug |
| `resolveSmzTableRowId(item, rowIndex)` | `String(item.id)` ou índice da linha |

---

## Diálogos

### Ativar no builder

```typescript
import { SmzDialogBuilder, SmzDialogsService } from '@ngx-smz/core';

service.open(
  new SmzDialogBuilder<void>()
    .withDialogTestId('order-edit')
    .setTitle('Editar pedido')
    .buttons()
      .confirm()
      .cancel()
      .custom('CLOSE IF VALID')
        .withTestId('close')
        .closeDialog()
        .buttons
      .topbar()
        .setIcon('fa-solid fa-question')
        .withTestId('help')
        .buttons
      .dialog
    .build()
);
```

| API | Onde | Efeito |
|-----|------|--------|
| `SmzDialogBuilder.withDialogTestId(id)` | builder do diálogo | grava `dialogTestId`; string em branco limpa o id |
| `SmzDialogCustomButtonBuilder.withTestId(id)` | botão custom do footer | chave de `{root}-custom-{id}` |
| `SmzDialogTopbarButtonBuilder.withTestId(id)` | botão do header | chave de `{root}-topbar-{id}` |

### Catálogo de `data-testid`

Assuma `.withDialogTestId('order-edit')`.

| Padrão | Exemplo | Elemento |
|--------|---------|----------|
| `{id}` | `order-edit` | Container do diálogo (`#dialog-container`) |
| `{id}-mask` | `order-edit-mask` | Overlay (máscara) |
| `{id}-header` | `order-edit-header` | Header |
| `{id}-title` | `order-edit-title` | Título |
| `{id}-minimize` | `order-edit-minimize` | Minimizar (se habilitado) |
| `{id}-maximize` | `order-edit-maximize` | Maximizar (quando não maximizado) |
| `{id}-restore` | `order-edit-restore` | Restaurar (quando maximizado) |
| `{id}-close` | `order-edit-close` | Fechar (X do header) |
| `{id}-content` | `order-edit-content` | Área de conteúdo |
| `{id}-footer` | `order-edit-footer` | Footer |
| `{id}-cancel` | `order-edit-cancel` | Cancelar nativo |
| `{id}-confirm` | `order-edit-confirm` | Confirmar nativo |
| `{id}-ok` | `order-edit-ok` | OK nativo |
| `{id}-save` | `order-edit-save` | Salvar nativo |
| `{id}-custom-{key}` | `order-edit-custom-close` | Botão custom do footer |
| `{id}-topbar-{key}` | `order-edit-topbar-help` | Botão da topbar / help |

Só os elementos **renderizados** aparecem. Se o diálogo não tem maximize, `{id}-maximize` não existe no DOM.

### Fallbacks de botões

- **Custom sem `withTestId`:** `{root}-custom-{slug(name)}`. Label `CLOSE IF VALID` → `order-edit-custom-close-if-valid`.
- **Topbar sem `withTestId`:** `{root}-topbar-{índice}` (`0`, `1`, …). `help()` também é topbar e cai nesse fallback.
- Prefira **`withTestId` explícito** em botões custom/topbar para o E2E não depender do label.

### Playwright (TypeScript)

```typescript
import { expect, type Page } from '@playwright/test';

const root = 'order-edit';

await expect(page.getByTestId(root)).toBeVisible();
await expect(page.getByTestId(`${root}-title`)).toBeVisible();

await page.getByTestId(`${root}-confirm`).click();
await expect(page.getByTestId(root)).toHaveCount(0);
```

Botão custom:

```typescript
await page.getByTestId(`${root}-custom-close`).click();
```

Maximize / restore:

```typescript
await page.getByTestId(`${root}-maximize`).click();
await expect(page.getByTestId(`${root}-restore`)).toBeVisible();
await page.getByTestId(`${root}-restore`).click();
```

Specs de referência nesta lib: [`e2e/dialogs/smz-dialog-builder.spec.ts`](../../../e2e/dialogs/smz-dialog-builder.spec.ts).

---

## Tabelas

### Ativar no builder

```typescript
import { SmzTableBuilder } from '@ngx-smz/core';

const state = new SmzTableBuilder()
  .withTableTestId('products')
  .setTitle('Produtos')
  .enableGlobalFilter()
  .buttons()
    .add('Refresh', () => { /* ... */ })
      .withTestId('refresh')
      .buttons
    .table
  .columns()
    .text('name', 'Nome')
    .table
  .build();
```

| API | Onde | Efeito |
|-----|------|--------|
| `SmzTableBuilder.withTableTestId(id)` | builder da tabela | grava `tableTestId`; string em branco limpa o id |
| `SmzCaptionButtonBuilder.withTestId(id)` | botão de caption | chave de `{root}-caption-{id}` |

O host `smz-ui-table` recebe `data-testid="{tableTestId}"` via `@HostBinding`.

### Catálogo de `data-testid`

Assuma `.withTableTestId('products')`, linha com `id: 'notebook-pro'`, coluna `name`.

| Padrão | Exemplo | Elemento |
|--------|---------|----------|
| `{id}` | `products` | Host `smz-ui-table` |
| `{id}-empty` | `products-empty` | Empty state em destaque (`smz-data-info`) |
| `{id}-caption` | `products-caption` | Toolbar da caption |
| `{id}-title` | `products-title` | Título da caption |
| `{id}-export-pdf` | `products-export-pdf` | Exportar PDF |
| `{id}-export-excel` | `products-export-excel` | Exportar Excel |
| `{id}-create` | `products-create` | Criar (modo editável) |
| `{id}-row-selection` | `products-row-selection` | Toggle de seleção de linhas |
| `{id}-row-expansion` | `products-row-expansion` | Toggle de expansão de linhas |
| `{id}-footer` | `products-footer` | Linha `<tr>` do rodapé de totais (`useSubTotal` / `setFooterLabel`) |
| `{id}-footer-{field}` | `products-footer-price` | Célula `<td>` do rodapé da coluna |
| `{id}-clear-filters` | `products-clear-filters` | Limpar filtros |
| `{id}-column-visibility` | `products-column-visibility` | Multiselect de colunas |
| `{id}-search` | `products-search` | Input de pesquisa global |
| `{id}-caption-{key}` | `products-caption-refresh` | Botão custom da caption |
| `{id}-column-{field}` | `products-column-name` | Header `<th>` |
| `{id}-row-{rowId}` | `products-row-notebook-pro` | Linha `<tr>` |
| `{id}-cell-{rowId}-{field}` | `products-cell-notebook-pro-name` | Célula `<td>` |
| `{id}-row-menu-{rowId}` | `products-row-menu-notebook-pro` | Trigger do menu da linha |

### Row id

```typescript
resolveSmzTableRowId(item, rowIndex)
```

1. Se `item.id` não for `null` / `undefined` / `''`, usa `String(item.id)`.
2. Caso contrário, usa o **índice da linha** (`0`, `1`, …).

O índice muda com filtro, ordenação e paginação. **Exija `id` estável nos itens** se o E2E for localizar linhas/células/menu.

A tabela PrimeNG usa `dataKey="id"` — o mesmo campo alimenta o test id da linha.

### Column field

`column.field` entra **cru** no suffix. Nested fields preservam o ponto:

```text
.text(namesof<Fic, SimpleNamedEntity>('category', 'name'), 'Categoria')
→ products-column-category.name
→ products-cell-{rowId}-category.name
```

Em Playwright, `getByTestId('products-column-category.name')` funciona (match exato). Em CSS, **quote** o atributo: `[data-testid='products-column-category.name']`.

### Caption sem `withTestId`

Fallback: `{root}-caption-{slug(label)}`. Label `ADICIONAR FIC` → `products-caption-adicionar-fic`. Prefira `withTestId('add')` para não acoplar o teste ao idioma do botão.

### Playwright (TypeScript)

```typescript
const root = 'products';
const rowId = 'notebook-pro';

const table = page.getByTestId(root);

await table.getByTestId(`${root}-search`).fill('Notebook');
await expect(table.getByTestId(`${root}-row-${rowId}`)).toBeVisible();
await expect(page.getByTestId(`${root}-cell-${rowId}-name`)).toContainText('Notebook Pro');

await page.getByTestId(`${root}-column-name`).click();
await page.getByTestId(`${root}-row-menu-${rowId}`).click();
```

Specs de referência nesta lib: [`e2e/tables/smz-table-builder.spec.ts`](../../../e2e/tables/smz-table-builder.spec.ts).

---

## Diálogo + formulário

São camadas **independentes**:

| Camada | Builder | `data-testid` | Como o E2E interage com campos |
|--------|---------|---------------|--------------------------------|
| Shell do diálogo | `withDialogTestId` | `{dialogId}`, `{dialogId}-confirm`, … | Abrir, confirmar, cancelar, fechar |
| Formulário interno | `withFormTestId` | valor exato no `<form>` raiz | Por **property name** do controle (`platform`, `description`), não por id hierárquico |

Forms **não** geram `data-testid` por input. O id do form só ancora o `<form>`; o teste preenche pelo `property` do `SmzFormBuilder`.

```typescript
new SmzDialogBuilder()
  .withDialogTestId('order-edit')
  .form()
    .withFormTestId('order-edit-form')
    .group()
      .text('description', 'Descrição')
      // ...
```

```typescript
await expect(page.getByTestId('order-edit')).toBeVisible();
await expect(page.getByTestId('order-edit-form')).toBeVisible();
await page.getByTestId('order-edit-confirm').click();
```

Em Playwright .NET com helpers rbk: `LocateSmzFormAsync("order-edit-form")` + `FillInputAsync("description", ...)`.

Tabela **dentro** de um diálogo: ative os dois roots (`withDialogTestId` + `withTableTestId`). Scope o locator da tabela no conteúdo do diálogo se houver mais de uma grade na página.

---

## Anti-padrões

- Clicar pelo **texto visível** (`CONFIRMAR`, `Cancelar`) quando `{id}-confirm` / `{id}-cancel` existem — labels mudam com i18n.
- Localizar tabela por seletor de componente Angular (`app-change-request-event-list tbody tr`) depois que `withTableTestId` foi definido.
- Usar o **índice da linha** como `rowId` quando o item tem (ou deveria ter) `id`.
- Reutilizar o mesmo root em dois diálogos ou duas tabelas visíveis ao mesmo tempo.
- Procurar `data-test-id` — o atributo é **`data-testid`**.
- Esperar ids de diálogo/tabela em `@ngx-smz/core` &lt; 21.6.0: a API não existe.

## Checklist (desenvolvedor ou AI)

1. Confirmar `@ngx-smz/core` ≥ 21.6.0.
2. Achar `new SmzDialogBuilder` / `new SmzTableBuilder` na feature.
3. Definir root kebab-case único com prefixo de feature.
4. Em botões custom/topbar/caption, chamar `withTestId` explícito.
5. Garantir `id` estável em cada item da tabela.
6. No E2E, localizar só por `data-testid` derivados deste catálogo; campos de form pelo `formTestId` + property name.
7. Validar no DevTools que o root e um suffix conhecido (`-confirm`, `-search`, `-row-{id}`) existem antes de escrever o teste.
