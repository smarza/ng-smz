# Theming an app that uses `@ngx-smz/ui-kit`

Instructions for an AI agent that must change the appearance of an Angular app built on `@ngx-smz/ui-kit`, `@ngx-smz/core` or `@ngx-smz/layout`. Everything referenced here ships in the npm package. Paths are relative to `node_modules/@ngx-smz/ui-kit/`.

## Rule

Change appearance in one place: the app's theme file, an object passed to `defineSmzTheme`. Do not write CSS against the libraries' internal DOM or classes.

## Files in the package

| Path | Use it to |
|---|---|
| `tokens/tokens.json` | Find tokens. One entry per token: `path`, `layer`, `type`, `value` (default; `{light, dark}` when it differs by mode), `description` (Portuguese), `cssVar`, `components`, optional `density`, `contrast`, `deprecated`. The top-level `galleryEntries` maps a component group to gallery page ids. |
| `tokens/theme.schema.json` | Validate a theme written as JSON. Lists every allowed key with its description and default. |
| `types/ngx-smz-ui-kit.d.ts` | Read the generated types `SmzPrimitiveTheme`, `SmzSemanticTheme`, `SmzComponentsTheme`, `SmzThemeDefinition`. A wrong token path fails TypeScript compilation. |
| `themes/default.css` | See the default value of every semantic CSS variable. Generated. Never edit or copy it. |
| `bin/smz-theme.mjs` | Compile a theme file to CSS (`npx smz-theme build`), convert an old theme CSS (`npx smz-theme migrate`), apply a JSON exported by the theme editor to the theme file (`npx smz-theme apply`). |
| `tokens/theme-engine.cjs` | Use the engine from Node without Angular: `defineSmzTheme`, `smzThemeToCss`, `smzFindToken`, `smzLiteralTokenValue`, `smzContrastRatio`, `smzParseColor`. |
| `tailwind.preset.js`, `tailwind.content.js` | Wire Tailwind in the app (see `README.md`). |

## Token model

Three layers. A token may reference its own layer or an earlier one, never a later one.

| Layer | Theme key | Example path | CSS variable |
|---|---|---|---|
| primitive | `primitive` | `blue.600` | none |
| semantic | `semantic` | `color.primary.default`, `radius.control` | `--smz-primary`, `--smz-radius-control` |
| component | `components` | `button.solid.primary.hover.background` | `--smz-button-solid-primary-hover-background` |

- Write a reference as `'{path}'` without the layer key: `'{color.surface.3}'`. A reference can sit inside an expression: `'color-mix(in srgb, {color.primary.default} 10%, transparent)'`.
- Every value is a string holding a CSS value: `'#7c3aed'`, `'0.25rem'`, `'600'`.
- Read the CSS variable name from `cssVar` in `tokens.json`. Do not derive it from the path: older semantic tokens keep historical names (`control.height.md` is `--smz-control-h`).

## Procedure

1. Find the theme file. Search the app for `defineSmzTheme(`. The usual location is `src/app/app.theme.ts`. If none exists, create it and apply it (step 5).
2. Find the token. Search `tokens/tokens.json` by component name (`"components":["table"]`), by path prefix (`"path":"table.row.`) or by description keyword. Prefer a semantic token when the change is app-wide and a component token when it concerns one component.
3. Edit the theme file. Put the value under the layer key, following the path:

```ts
import { defineSmzTheme } from '@ngx-smz/ui-kit';

export const appTheme = defineSmzTheme({
  name: 'my-app',
  semantic: {
    radius: { control: '0.25rem' },                                    // both modes
    light: { color: { primary: { default: '#7c3aed', hover: '#6d28d9', active: '#5b21b6', contrast: '#ffffff' } } },
    dark: { color: { primary: { default: '#a78bfa', hover: '#c4b5fd', active: '#ddd6fe', contrast: '#1e1b4b' } } },
  },
  components: {
    table: { row: { selected: { background: 'color-mix(in srgb, {color.primary.default} 20%, transparent)' } } },
  },
  density: 'compact',                    // 'compact' | 'normal' | 'comfortable'
  base: { rootFontSize: 16, scale: 1 },  // set rootFontSize when the app's root font size is not 16px
  defaults: { button: { variant: 'outlined' } },
});
```

4. Validate. `defineSmzTheme` throws on an unknown path, an unknown reference, or a reference to a later layer. Run:

```bash
npx smz-theme build src/app/app.theme.ts --out src/theme.generated.css
```

   A non-zero exit lists every problem. Fix the theme file and rerun. To validate without writing a file, omit `--out` and discard the output.

5. Apply the theme. Check which of these the app already does and keep it:

   - App uses `@ngx-smz/core`: `new SmzUiBuilder().setTheme(appTheme)`.
   - App uses the kit alone: add `provideSmzTheme(appTheme)` to the bootstrap providers.
   - Build-time CSS: add the file generated in step 4 to the `styles` array of `angular.json`, after `node_modules/@ngx-smz/ui-kit/themes/default.css`. Regenerate it after every theme change.

   `themes/default.css` must stay in `styles` in all cases.

6. Verify in the gallery (next section).

## Theme file reference

| Key | Meaning |
|---|---|
| `extends` | A resolved theme to start from: another `defineSmzTheme` result or a preset (`smzDefaultPreset`, `smzLegacyPrimePreset`, `smzAthenaPreset`, `smzHephaestusPreset`). Omitted: the default preset. |
| `semantic.light`, `semantic.dark`, `components.light`, `components.dark` | Values for one mode only. Values outside these keys apply to both modes. |
| `density` | Control height and padding preset. |
| `base.rootFontSize`, `base.scale` | Convert and scale `rem` dimensions. |
| `defaults` | Default inputs per component. Keys read by the code: `button` (`severity`, `variant`, `size`, `rounded`), `badge` (`severity`), `tag` (`severity`, `rounded`), `input` (`size`), `message` (`severity`), `selectButton` (`size`), `confirmDialog` (`rejectSeverity`, `rejectVariant`, `acceptSeverity`), `dialog` (`closeButtonVariant`: `'text'` or `'outlined'`; `cancelButtonVariant`: `'solid'`, `'outlined'` or `'text'`; `cancelButtonSeverity`). `dialog.cancelButton*` style the Cancel button of `@ngx-smz/core` dialogs and are ignored when the app sets `builtInButtons.cancelClass`. Unknown keys are ignored without error. `defaults` reach components only through `provideSmzTheme` or `SmzUiBuilder.setTheme`, not through CSS. |

Runtime API (`SmzThemeService`, injectable): `setTheme`, `patch`, `setMode('light' | 'dark')`, `setDensity`, `setScale`, `resolve(path)`. Dark mode is `data-smz-mode="dark"` on `<html>`.

Scoped theme: import `SmzThemeDirective` and write `<section [smzTheme]="{ semantic: { radius: { control: '0' } } }" smzThemeMode="dark">`. Overlays opened from inside the section inherit it.

## Theme editor and end-user theme (`@ngx-smz/core`)

Both live in `@ngx-smz/core`, not in the kit. They edit the same contract: catalog tokens, `density` and `base.scale`.

### Visual theme editor (development)

Turn it on in the app configuration:

```ts
new SmzUiBuilder().setTheme(appTheme).enableThemeEditor({ themeFile: 'src/app/app.theme.ts' })
```

- App without `SmzUiBuilder`: add `provideSmzThemeEditor({ themeFile: 'src/app/app.theme.ts' })` to the bootstrap providers.
- Options (`SmzThemeEditorOptions`, all optional): `allowInProduction` (default `false`: the editor does not exist in a production build), `storageKey`, `themeFile` (default `src/app/app.theme.ts`), `themeExport` (default `appTheme`), `restoreDraft` (default `true`).
- Open it: `showThemeEditor: true` in the `Topbar` object given to the `@ngx-smz/layout` shell, or `<button smzThemeEditorButton>` (`SmzThemeEditorButtonComponent`) in any header, or `inject(SmzThemeEditorLauncher)`. The button hides itself when the editor is not enabled.
- The draft (token overrides by mode, density, scale) is kept in `localStorage` under `smz-theme-editor:draft:v1:<storageKey>` and applied again at startup.
- Export formats: a TypeScript theme file (`defineSmzTheme` with only what changed), the `smz-theme apply` JSON, Design Tokens (DTCG) and CSS variables. Import accepts the first three; every token is validated against the catalog.
- The Save tab writes the theme file through the File System Access API (Chromium). Elsewhere it gives a `tema.json` and the command below.
- `<app-configurator>` / `Topbar.showConfigurator` of `@ngx-smz/layout` is a deprecated shortcut of this editor. Do not add it to new code.

### Apply a JSON exported by the editor

```bash
npx smz-theme apply tema.json src/app/app.theme.ts
```

```json
{
  "name": "my-app",
  "overrides": {
    "radius.control": "0.25rem",
    "color.primary.default": { "light": "#7c3aed", "dark": "#a78bfa" }
  },
  "density": "compact",
  "base": { "scale": 1 }
}
```

`overrides` is required: token path (no layer key) to a string (both modes) or to `{ light?, dark? }`. `name`, `density` and `base.scale` are optional. `--out <file>` writes to another file. The command reads the theme file as text and rewrites only the object of its single `defineSmzTheme({ … })` call; comments inside that object are lost. It refuses, and writes nothing, on an unknown token path or when the object contains a spread, a call, an array or a template with `${…}`.

### End-user theme

Lets a user of the app change only what the app releases. Preferences are stored per user and applied at startup.

```ts
new SmzUiBuilder()
  .setTheme(appTheme)
  .enableEndUserTheme({ tokens: ['color.primary.default', 'mode', 'density', 'scale'], claim: 'CHANGE_APPEARANCE' })
```

- `tokens` (required): token paths plus the settings `'mode'`, `'density'`, `'scale'`. Anything else is discarded.
- `claim` (optional): claim or list of claims (any) required to see the panel and to have preferences applied. Override the check with the `SMZ_END_USER_THEME_ACCESS` token.
- `store` (optional): an `SmzThemeStore` (`load(): Promise<SmzEndUserThemePreferences | null>`, `save(preferences): Promise<void>`, `clear(): Promise<void>`). Default: `localStorage`, key `smz-theme:user:v1:<storageKey>`.
- `contrastPolicy` (optional): `'confirm'` (default) or `'block'` for a colour that breaks WCAG AA.
- Place `<smz-end-user-theme-panel closable (closed)="..." />` (`SmzEndUserThemePanelComponent`) in a dialog, drawer or page. It renders nothing for a user without the claim.
- App without `SmzUiBuilder`: `provideSmzEndUserTheme(options)`.

## Verify with the gallery

The reference gallery renders every component in every variant and state with the app's theme. It ships in `@ngx-smz/core`, not in the kit.

1. Check that the app's routes contain the gallery. If not, add:

```ts
{ path: 'design-system/gallery', loadChildren: () => import('@ngx-smz/core').then((m) => m.SMZ_DESIGN_SYSTEM_GALLERY_ROUTES) }
```

2. Find the page id of the component you changed: `galleryEntries[<group in kebab-case>]` in `tokens.json`, or the group name in kebab-case when it has no entry there (`selectButton` is `select-button`, `table` is `smz-tables`).
3. Open `/design-system/gallery/<id>` in light and dark mode and confirm the change. Scenes that open an overlay use `?scene=<name>`.
4. When you change a colour that carries text, check contrast. Tokens with a `contrast` field in `tokens.json` name the background they must reach WCAG AA (4.5:1) against, for example `color.primary.contrast` against `color.primary.default`. The app theme is not checked automatically.

## Never

- Never write CSS selectors against internal classes or DOM of the libraries (`.p-*`, `ui-*` element internals, Tailwind classes in templates, `::ng-deep`). They change without notice. `data-smz-part` attributes mark stable parts for structural needs only, not for colour, radius or font.
- Never hard-code a colour, radius, shadow or font size in app CSS to restyle a library component. Set the token.
- Never set `--smz-*` variables by hand in app stylesheets or in `style` attributes. Set the token in the theme file, which keeps both modes, scopes and legacy aliases consistent.
- Never edit files under `node_modules/@ngx-smz/`, and never copy `themes/default.css` into the app.
- Never invent a token path. If `tokens.json` has no token for the change, say so and stop; do not fall back to a selector override.
- Never add `!important` or raise specificity to beat the kit.
- Never use the legacy variables (`--surface-*`, `--text-color`, `--primary-color`) or the RGB channel variables (`--smz-color-*`) in new code. They are aliases that will be removed in 22.0.
- Never reference a later layer (a semantic token cannot reference a component token).
- Never change a text colour or its background alone when the pair is listed under `contrast`.

## Known limits

- `smz-theme` has three commands: `build <theme-file>` (`--out <file>`, `--export <name>`, `--full`, `--scope <selector>`), `migrate <theme.css>` (`--out`, `--name`, `--export`; `migrate --overrides <sheet.css|scss>` only reports) and `apply <theme.json> <app.theme.ts>` (`--out <file>`). `build` needs `esbuild` in the project for `.ts` input (the Angular CLI installs it).
- There is no command to validate, list tokens or compare versions. To validate, run `build`.
- A theme in `.json` takes a preset name in `"extends"`: `"default"`, `"legacyPrime"`, `"athena"` or `"hephaestus"`.
- The CSS from `smz-theme build` carries neither `defaults` nor the density.
- The legacy layouts of `@ngx-smz/core` (`athena`, `new-athena`, `hephaestus`) do not read the theme file. `layout.*` tokens apply to `<app-layout>` from `@ngx-smz/layout`.
- The theme editor exists in development builds only (unless `allowInProduction: true`), and writes the theme file directly only in browsers with the File System Access API.
- `defaults.dialog.closeButtonVariant` does not reach the close button of `@ngx-smz/core` dialogs (`SmzDialogBuilder`); style that one with `dynamicDialog.action.*` tokens.
- There is no token diff command. To compare two versions, diff their `tokens/tokens.json` by `path`.
