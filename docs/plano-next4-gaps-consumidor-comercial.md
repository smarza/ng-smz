# Plano: gerar `21.9.0-next.4` (gaps encontrados migrando o app Comercial)

Origem: migração do projeto consumidor `Varejo_2026/Front/Comercial` (branch `migracao-sem-primeng`) usando `21.9.0-next.3`. A infraestrutura (deps, tema, Tailwind, ícones) foi migrada, mas o app **não compila** porque a lib não oferece equivalente público para componentes Prime usados direto em templates. Esta `next.4` deve fechar esses gaps.

Contexto de publicação: ver `docs/publishing-prerelease.md`. As três libs (`ui-kit`, `core`, `layout`) mantêm a mesma versão.

## 1. Gaps a implementar/expor

Contagem = ocorrências nos templates do Comercial.

| # | Componente Prime | Uso no app | Situação na lib | O que fazer |
|---|---|---|---|---|
| 1 | `p-table` + `pSortableColumn`, `p-sortIcon`, `pSelectableRow`, `pEditableColumn`, `p-tableCheckbox`, `p-tableHeaderCheckbox`, `pRowToggler`, `p-columnFilter`, `pTemplate` | 24 templates, 31 usos | Existe o fork (`projects/ngx-smz-ui/src/lib/modules/smz-tables/ui-table/ui-table.ts`, `TableModule`) mas **não é exportado** em `public-api` | Exportar `TableModule` (e `Table`, `SortableColumn`, `SortIcon`, `SelectableRow`, `RowToggler`, `TableCheckbox`, `TableHeaderCheckbox`, `ColumnFilter`...) no public-api do core, com os mesmos seletores `p-*`; ou, de preferência, renomear/documentar como `ui-table` e manter alias. Garantir que o CSS (`ui-table.css`) vale também fora do `smz-ui-table`. |
| 2 | `p-treeTable` (`pTemplate`, `ttRow`, `p-treeTableToggler`, ...) | 7 templates, 41 usos | **Não existe** | Criar `ui-tree-table` (colunas, expansão, seleção single/multiple/checkbox, `smzTemplate` header/body/caption/footer/emptymessage, ordenação e paginação opcionais). |
| 3 | `p-card` (header/title/subtitle/content/footer) | 4 templates | **Não existe** | Criar `ui-card` com slots `header`, `title`, `subtitle`, `content`, `footer`. |
| 4 | `p-panel` (header, toggleable, collapsed) | 2 templates, 11 usos | **Não existe** | Criar `ui-panel` com `header`, `toggleable`, `collapsed`, templates `header`/`icons`/`footer`. |
| 5 | `p-floatlabel` (variants `on`/`in`/`over`) | 3 templates, 23 usos | **Não existe** | Criar `ui-float-label` envolvendo input/select/multiselect/date-picker (label flutuante ao focar/ter valor). |
| 6 | `p-chart` (Chart.js) | 2 templates | **Não existe** (core tem `smz-ui-chart`) | Decidir: expor `ui-chart` (wrapper simples de Chart.js com `type`, `data`, `options`) ou documentar `smz-ui-chart` como substituto com mapeamento de inputs. |
| 7 | `p-splitter` (+ `p-splitterPanel`) | 1 template | **Não existe** | Criar `ui-splitter` (horizontal/vertical, `panelSizes`, `minSizes`, redimensionável). |
| 8 | `p-fileupload` | 1 template | **Não existe** (core tem `FileUploadComponent`) | Verificar se `FileUploadComponent` cobre; senão criar `ui-file-upload` (modo básico/advanced, `accept`, `maxFileSize`, `multiple`, eventos `selected`/`removed`/`uploaded`). |
| 9 | `p-confirmdialog` + `ConfirmationService` | 1 template + providers | **Não existe** | Expor serviço de confirmação do ui-kit (ex.: `SmzConfirmationService` + `<ui-confirm-dialog>`), ou documentar `showConfirmation`/`Confirmable` do core como substituto e o que fazer com `ConfirmationService`. |
| 10 | `p-progressspinner` | 1 template | **Não existe** | Criar `ui-progress-spinner` (ou documentar uso de `fa-spin`/skeleton). |
| 11 | `p-tree` | 1 template | `ui-tree` existe mas a API difere | Documentar o mapeamento de inputs/outputs (`value`→..., `(onNodeSelect)`→`(nodeSelect)`...) com exemplo. |

Aceitável documentar (sem componente novo): itens 6, 8, 9, 10, 11 se já houver substituto — nesse caso, escrever o mapeamento em `docs/` e na página `/ui-kit` do app `demos`.

## 2. Passos no repositório `ng-smz`

1. Criar branch a partir da base atual (ex.: `feat/next4-gaps-comercial`).
2. Para cada item da seção 1:
   - implementar em `projects/ngx-smz-ui-kit` (componentes novos) ou exportar em `projects/ngx-smz-ui` (tabela);
   - seguir as convenções do kit: tokens `--smz-*`, `SmzValueAccessor` quando for controle de formulário, `smzTemplate` em vez de `pTemplate`, outputs sem prefixo `on` (o lint proíbe);
   - adicionar ao `public-api`, ao `tailwind.content` se emitir classes novas, e incluir exemplo na página `/ui-kit` do `demos`.
3. Para a tabela (item 1), validar com `demos`/e2e que ordenar, filtrar, paginar, selecionar e editar linha seguem iguais, usando o seletor `p-table` direto (fora do `smz-ui-table`).
4. Rodar `npm run check:primeng` (catraca) e lint; sem novos imports de Prime.
5. Subir a versão das três libs para `21.9.0-next.4` (`projects/ngx-smz-ui-kit/package.json`, `projects/ngx-smz-ui/package.json`, `projects/ngx-smz-ui-layout/package.json`, e dependências internas/peers entre elas). Atualizar `docs/publishing-prerelease.md` (linha "21.9.0-next.3") e `CHANGELOG.md`.
6. Build e publicação, na ordem **kit → core → layout**:

   ```bash
   npm run publish:kit -- --tag next --dry-run
   npm run publish:core -- --tag next --dry-run
   npm run publish:layout -- --tag next --dry-run
   # ok? repetir sem --dry-run
   ```

   Alternativa sem registry (tarball local): `node scripts/publish-smz-ui.mjs --package <kit|core|layout> --pack` e `npm i C:/Git/Pessoal/ng-smz/dist/packs/*.tgz` no consumidor.
7. Confirmar: `npm view @ngx-smz/ui-kit dist-tags` mostra `next: 21.9.0-next.4` e `latest` inalterado.

## 3. Validar no consumidor (Comercial)

Em `C:\Git\Pessoal\Varejo_2026\Front\Comercial`, branch `migracao-sem-primeng`:

```bash
npm i --save-exact @ngx-smz/ui-kit@21.9.0-next.4 @ngx-smz/core@21.9.0-next.4 @ngx-smz/layout@21.9.0-next.4
```

Pedir para retomar a migração (prompt `docs/prompt-migracao-sem-primeng.md`, a partir do passo 2). Já estão feitos: dependências, `tailwind.config.js`, `angular.json`, `src/theme.css`, `styles.scss` e ícones FontAwesome. Faltam: imports `primeng/*` (71 `primeng/api`, 47 `button`, 39 `table`...), `pTemplate`→`smzTemplate`, `MenuItem`/`TreeNode`→tipos do kit, `providePrimeNG`/`ConfirmationService` em `app.module.ts`, overrides `.p-*` em `src/styles/app-theme/`, baseline visual antes×depois.

## 4. Critério de pronto

- Todos os itens da seção 1 têm componente exportado **ou** mapeamento documentado.
- `ng build` do Comercial (dev e produção) passa sem `primeng`.
- Tabelas diretas (`p-table`/tree-table) com o mesmo comportamento e visual equivalente (ordenação, filtro, seleção, expansão, paginação, scroll).
