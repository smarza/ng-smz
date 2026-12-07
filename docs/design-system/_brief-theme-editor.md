# Brief: theme editor, wave B (working file, never committed)

Wave A left the foundation in `projects/ngx-smz-ui/src/lib/modules/smz-theme-editor/` (below: `TE/`). Mockup: `docs/mockups/theme-editor.html`. Rules: `AGENTS.md` > Design System. UI text in pt-BR; code and comments in English.

## State: `inject(SmzThemeEditorService)` (`TE/state/theme-editor.service.ts`, API in `TE/state/theme-editor.state.ts`)

Readonly signals: `base` (SmzTheme), `draft` (`{ overrides: Record<path, { light?, dark? }>, density?, scale? }`), `theme` (base + draft, what the app shows), `diff` (`{ tokens: { path, layer, group, mode, before, after }[], density?, scale? }`), `changeCount`, `changedPaths` (Set), `isDirty`, `status` (`clean | draft | saved`), `history` (`{ id, label, draft }[]`), `historyIndex`, `canUndo`, `canRedo`, `isOpen`, `activeTab`, `restoredAt` (ISO or null), `tabBadges`. Plain fields: `config`, `themeFile`.

Methods (nothing throws for user input; a returned `SmzThemeEditorIssue[]` is empty when accepted):
- Read: `rawValue(path, mode)`, `resolvedValue(path, mode)`, `isChanged(path, mode?)`, `changesIn(prefix)`.
- Edit: `setToken(path, value, scope = 'both', label?)`, `setTokens(edits, label)` (one history entry, all or none), `setDensity(d | undefined)`, `setScale(n | undefined)`, `loadDraft(draft, label, 'replace' | 'merge')`.
- Live without history (dragging): `previewToken`, `previewTokens`, `previewScale`; then `commit(label)`.
- Reset: `resetToken(path, scope)`, `resetGroup(prefix)` (component or any path prefix), `resetAll()`.
- History: `undo()`, `redo()`, `goTo(index)`.
- Base: `setBase(theme, { keepDraft })` (preset gallery; restarts history). `syncTarget()` runs by itself when someone else calls `SmzThemeService.setTheme`.
- Persistence: `markSaved()`, `restoreDraft()`, `discardDraft()`. The draft is written to localStorage on every commit.
- Panel: `openPanel(tab?)`, `closePanel()`, `togglePanel()`, `selectTab(id)`, `setTabBadge(id, n | null)` (the "Alterações" badge is automatic).
- `scope` is `'light' | 'dark' | 'both'`; primitives always take both. Mode in edit = `inject(SmzThemeService).mode()` / `setMode()` (kit). Density and scale must go through the editor service, not `SmzThemeService`.

Types: `TE/theme-editor.models.ts`. Catalog access comes from `@ngx-smz/ui-kit`: `SMZ_TOKENS`, `smzFindToken`, `SMZ_TOKEN_CATALOG`, `smzTokenGalleryEntries`, `smzParseColor`, `SMZ_THEME_PRESETS`.

## Serialization (pure, `TE/serialization/`)

- `theme-editor-export.ts`: `smzExportThemeTs(draft, { name?, exportName?, extends?, extendsFrom? })`, `smzExportThemeJson(draft, name?)` / `smzExportThemeApplyObject` (`smz-theme apply` format), `smzExportThemeDtcg(draft, name?)` / `smzExportThemeDtcgObject`, `smzExportThemeCss(base, draft, { full?, scope? })`.
- `theme-editor-import.ts`: `smzImportTheme(input: unknown, format?: 'apply' | 'definition' | 'dtcg')` -> `{ format, draft, name?, imported, issues, blocked }`. Reads JSON text, the TS source of a theme file, or an object. Unknown token = warning (discarded); bad reference, wrong type, bad shape = error (`blocked`, empty draft). Feed `result.draft` to `editor.loadDraft`.
- `theme-editor-validate.ts`: `smzValidateTokenValue(path, value, mode?)`, `smzThemeEditorHasErrors`, `smzThemeEditorIssue`.
- `theme-editor-draft.ts`: `smzDraftToDefinition`, `smzDraftToTheme`, `smzDiffDraft`, `smzPruneDraft`, `smzDraftSetToken`, `smzDraftResetToken`, `smzDraftResetGroup`, `smzSerializeDraft`, `smzDraftsEqual`.
- `theme-editor-source.ts`: `smzApplyDraftToThemeSource(source, draft)` (browser version of `smz-theme apply`). `theme-editor-ts-literal.ts`: its parser and writer.

## Persistence (`TE/persistence/`)

- `theme-editor-draft-storage.ts`: `smzCreateDraftStorage(key, storage?, now?)` -> `{ key, read(), write(draft, saved?), clear() }`; key `smz-theme-editor:draft:v1:<suffix>`. Injected as `SMZ_THEME_EDITOR_DRAFT_STORAGE` (`TE/state/theme-editor.tokens.ts`).
- `theme-editor-file-writer.ts`: `smzSaveThemeDraft({ draft, themeFile?, handle?, host? })` -> status `written | cancelled | denied | unsupported | refused | failed`; all but the first two carry `fallback: { command, json, jsonFileName }` (`npx smz-theme apply tema.json <themeFile>`). Also `smzThemeFileAccessSupported()`, `smzThemeApplyCommand()`, `smzThemeEditorCliFallback()`. After `written`, call `editor.markSaved()` and keep the handle.

## Shell and how a tab plugs in

- `TE/shell/theme-editor-panel.component.ts`: header (status, undo, redo, discard, close), `<smz-theme-editor-toolbar />`, tabs, body. Body = the component of the active tab, from `TE/shell/theme-editor-tabs.ts` (`SMZ_THEME_EDITOR_TABS`).
- A tab is a standalone OnPush component in its own file. **To build a tab, rewrite its file and keep the class name and the selector**; nothing else changes. Host `class: 'contents'` puts its root elements in the body flex column (padding and gap come from the shell). Helper components go in a subfolder owned by the worker.
- The panel is a theme scope pinned to the default preset: inside it the semantic utilities show the default theme, not the theme in edit. To show the edited value (swatch, preview), use `editor.resolvedValue()` in a style binding, or a `[smzTheme]="editor.theme()"` container.
- Outside the main bundle: everything under `TE/` except `public-api.ts`, `theme-editor.models.ts`, `theme-editor.options.ts`, `theme-editor.providers.ts`, `theme-editor.launcher.ts`, `theme-editor-button.component.ts`, `persistence/theme-editor-draft-key.ts`. Those must never import the lazy files statically.

Placeholder files (one owner each):

| File | Class | Owner |
|---|---|---|
| `TE/tabs/tokens-tab.component.ts` | `SmzThemeEditorTokensTabComponent` | 1 |
| `TE/toolbar/theme-editor-toolbar.component.ts` | `SmzThemeEditorToolbarComponent` | 2 |
| `TE/tabs/inspector-tab.component.ts` | `SmzThemeEditorInspectorTabComponent` | 2 |
| `TE/tabs/palette-tab.component.ts` | `SmzThemeEditorPaletteTabComponent` | 2 |
| `TE/tabs/contrast-tab.component.ts` | `SmzThemeEditorContrastTabComponent` | 2 |
| `TE/tabs/changes-tab.component.ts` | `SmzThemeEditorChangesTabComponent` | 3 |
| `TE/tabs/history-tab.component.ts` | `SmzThemeEditorHistoryTabComponent` | 3 |
| `TE/tabs/presets-tab.component.ts` | `SmzThemeEditorPresetsTabComponent` | 3 |
| `TE/tabs/transfer-tab.component.ts` | `SmzThemeEditorTransferTabComponent` | 3 |
| `TE/tabs/save-tab.component.ts` | `SmzThemeEditorSaveTabComponent` | 3 |

## Tokens

Group `themeEditor` (`--smz-theme-editor-*`, classes `*-ui-theme-editor-*`), gallery entry `smz-theme-editor`. Catalog folder: `projects/ngx-smz-ui-kit/src/lib/theme/catalog/components/`. Existing (shell, `theme-editor.ts`, lead only): `zIndex`, `width`, `background`, `color`, `borderColor`, `sheet.{height,shadow}`, `header.{paddingX,paddingY,gap,borderColor}`, `title.{fontSize,fontWeight}`, `status.{gap,fontSize,fontWeight,color}`, `statusDot.{size,radius,background}`, `statusDot.draft.background`, `statusDot.saved.background`, `body.{paddingX,paddingY,gap}`, `launcherBadge.{background,color,fontSize,fontWeight,radius,paddingX}`.

Adding tokens (workers cannot build, so follow `components/README.md` to the letter):
- Each worker has its own, already registered, empty file: 1 `theme-editor-authoring.ts`, 2 `theme-editor-preview.ts`, 3 `theme-editor-workflow.ts`. Top-level keys there become `themeEditor.<key>.…`; use only the parts reserved in the file header, so two workers never create the same key.
- Path `themeEditor.<part>.<state>.<property>`; last segment from `SMZ_COMPONENT_PROPERTIES` (`../catalog.ts`). Default = `'{semantic.path}'` or a literal; never a primitive, never per mode. Helpers in `helpers.ts`.
- Class to write = the README table, as a complete literal: `themeEditor.tree.row.hover.background` -> `hover:bg-ui-theme-editor-tree-row-hover`. Semantic utilities need no token (`text-ui-sm`, `text-ui-fg-muted`, `bg-ui-surface-0`, `border-ui-line`, `rounded-control`, `h-control`, `font-ui-mono`, `shadow-overlay`, `duration-ui`). Prefer kit components (`@ngx-smz/ui-kit`) over new tokens.
- Counted as debt (gate fails): `rounded*` (also the bare `rounded` attribute: write `[rounded]="true"`), `shadow*`, `font-bold|medium|…`, `text-sm|lg|…`, `opacity-N`, `duration-N`, palette classes, `x-[arbitrary]`, hex and `rgb(` literals in non-spec `.ts`/`.html` (even in strings: the quoted word `'shadow'` counts). Spacing utilities (`p-2`, `gap-3`, `w-10`) are free.
- Every token must be used by a class and must change a computed style in some scene of the gallery entry. Report to the lead: tokens added, and which state the gallery needs to show them. The lead runs `build:design-tokens`, the gates and the baselines.

## Split of wave B (disjoint files)

1. **Authoring**: `tabs/tokens-tab.component.ts`, new `TE/tokens/**` (three-layer tree with counts, search by path, component and value with match reason, row with preview, raw value, changed marker and reset, per-type controls: colour with reference and alpha, typography, radius, shadow, border, duration), catalog file `theme-editor-authoring.ts`. Controls call `previewToken` while dragging and `commit` on release.
2. **Preview**: `toolbar/theme-editor-toolbar.component.ts`, `tabs/inspector-tab.component.ts`, `tabs/contrast-tab.component.ts`, `tabs/palette-tab.component.ts`, new `TE/preview/**` (mode, density, scale, App or Gallery preview with light and dark side by side, element picker by `data-smz-part`, WCAG AA pairs from `$contrast`, 11-tone palette with `setTokens`), catalog file `theme-editor-preview.ts`. Sets the contrast badge with `setTabBadge('contrast', n)`.
3. **Workflow**: `tabs/changes-tab.component.ts`, `tabs/history-tab.component.ts`, `tabs/presets-tab.component.ts`, `tabs/transfer-tab.component.ts`, `tabs/save-tab.component.ts`, new `TE/workflow/**` and `TE/end-user/**` (`.enableEndUserTheme({ tokens, claim, store })`, `SmzThemeStore` with a localStorage implementation, block or confirm below AA, restore default), catalog file `theme-editor-workflow.ts`.

Cross-worker needs: worker 1 exposes "go to token" as a function in `TE/tokens/` that workers 2 and 3 call only through `editor.selectTab('tokens')` plus a signal the lead adds to the state on request; worker 3 reuses the contrast function of worker 2 only after the lead moves it to a shared file. Ask the lead; do not edit another worker's files.

Lead only: `TE/state/**`, `TE/serialization/**`, `TE/persistence/**`, `TE/shell/**`, `TE/public-api.ts`, `TE/theme-editor.*.ts`, `TE/theme-editor-button.component.ts`, catalog `theme-editor.ts`, `index.ts`, `gallery-entries.ts`, generated files, the gallery entry (`smz-design-system/gallery/entries/core/smz-theme-editor.entry.ts`, manifest `core-c.manifest.ts`, loaders), `ui-builder.ts`, `ngx-smz-ui.config.ts`, `ngx-smz-ui.module.ts`, `@ngx-smz/layout` `app.topbar.ts`, demos, e2e and baselines, CHANGELOGs.

## Known gaps left by wave A

- `smz-theme apply` ignores `density` and `base.scale` of the exported JSON (only `overrides` and `name` are applied by the CLI).
- Docked panel shrinks the page with `margin-inline-end` on `<body>`; elements with `position: fixed` and full width (the `@ngx-smz/layout` topbar) stay under the panel.
- `themeExport` option is stored but not used yet (meant for `smzExportThemeTs({ exportName })`).
- The mockup's token counts (592 / 50 / 1477) are now 592 / 50 / 1508+: read them from `SMZ_TOKENS`, never hard-code.
