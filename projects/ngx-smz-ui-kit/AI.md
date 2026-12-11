# Theming an app that uses `@ngx-smz/ui-kit`

Instructions for an AI agent that must change the appearance of an Angular app built on `@ngx-smz/ui-kit`, `@ngx-smz/core` or `@ngx-smz/layout`. Everything referenced here ships in the npm package. Paths are relative to `node_modules/@ngx-smz/ui-kit/`.

## Rule

Change appearance in one place: the app's theme file, an object passed to `defineSmzTheme`. Do not write CSS against the libraries' internal DOM or classes.

## Files in the package

| Path | Use it to |
|---|---|
| `tokens/tokens.json` | Find tokens. One entry per token: `path`, `layer`, `type`, `value` (default; `{light, dark}` when it differs by mode), `description` (Portuguese), `cssVar`, `components` (component group, already in kebab-case), optional `legacyChannels`, `density`, `contrast`, `deprecated`. The top-level `galleryEntries` maps a component group to gallery page ids. |
| `tokens/theme.schema.json` | JSON Schema (draft 2020-12) of a theme written as JSON. Lists every allowed key with its description and default. The package ships no validator for it: point an editor or your own validator at it, or run `smz-theme build` (see "Theme as JSON"). |
| `types/ngx-smz-ui-kit.d.ts` | Read the generated types `SmzPrimitiveTheme`, `SmzSemanticTheme`, `SmzComponentsTheme`, `SmzThemeDefinition`. A wrong token path fails TypeScript compilation. |
| `themes/default.css` | See the default value of every semantic CSS variable. Generated. Never edit or copy it. |
| `bin/smz-theme.mjs` | Compile a theme file to CSS (`npx smz-theme build`), convert an old theme CSS (`npx smz-theme migrate`), apply a JSON exported by the theme editor to the theme file (`npx smz-theme apply`). |
| `tokens/theme-engine.cjs` | Use the engine from Node without Angular: `defineSmzTheme`, `smzThemeToCss`, `smzFindToken`, `smzLiteralTokenValue`, `smzContrastRatio`, `smzParseColor`, `SMZ_CONTRAST_AA`, `SMZ_THEME_PRESETS`. Load it with `require('@ngx-smz/ui-kit/tokens/theme-engine.cjs')`. |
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
- Channel variables. A semantic colour token with a `legacyChannels` field has two variables: the channel variable (`--smz-color-primary: 15 118 110`, space-separated RGB) and the full-colour variable derived from it in `themes/default.css` (`--smz-primary: rgb(var(--smz-color-primary))`). You set the token (`color.primary.default: '#0f766e'`); the engine emits the channel variable and the full-colour variable follows. So the output of `smz-theme build` legitimately contains `--smz-color-*` lines. When the value is not an opaque literal colour (`color-mix(…)`, a `var()`, an alpha below 1), the engine writes the full-colour variable directly, leaves the channel variable at its previous value and prints a warning. Never hand-write either variable; in app CSS read the full-colour one (`var(--smz-primary)`).

## Procedure

1. Find the theme file. Search the app for `defineSmzTheme(`. The usual location is `src/app/app.theme.ts`. If none exists, create it and apply it (step 5).
2. Find the token. Search `tokens/tokens.json` by path prefix (`"path": "table.row.`), by component group (the kebab-case name listed under `components`, such as `"table"`) or by description keyword. The file is pretty-printed: keep the space after the colon when you search. Prefer a semantic token when the change is app-wide and a component token when it concerns one component.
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

   A non-zero exit lists every problem. Fix the theme file and rerun. To validate without writing a file, omit `--out` and discard the output (the CSS goes to standard output, messages to standard error).

   - CLI messages are in Portuguese. `token desconhecido na camada semantic: "color.nope"` is an unknown path; `referencia um token que não existe` is an unknown reference; `preset desconhecido em "extends"` is a wrong preset name in a JSON theme; a line starting with `smz-theme: aviso:` is a warning and does not fail the build.
   - A `.ts`, `.js`, `.mjs` or `.cjs` theme is bundled with `esbuild`, which the CLI resolves from the current working directory (`createRequire(<cwd>/package.json)('esbuild')`). Run the command from the app root, where the Angular CLI has installed `esbuild`. If it prints `o esbuild não foi encontrado no projeto`, run `npm i -D esbuild` there or write the theme as `.json`, which needs no `esbuild`.

5. Apply the theme. Check which of these the app already does and keep it (see "Wiring" below for the complete code):

   - App uses `@ngx-smz/core`: `.setTheme(appTheme)` on the app's `SmzUiBuilder`.
   - App uses the kit alone: add `provideSmzTheme(appTheme)` to the bootstrap providers.
   - Build-time CSS, in addition to one of the two above: add the file generated in step 4 to the `styles` array of `angular.json`, after `node_modules/@ngx-smz/ui-kit/themes/default.css`. Regenerate it after every theme change.

   `themes/default.css` must stay in `styles` in all cases.

6. When you changed a background, change what sits on it ("Change a background together with what sits on it").
7. Verify in the gallery ("Verify with the gallery").

## Wiring

### App on `@ngx-smz/core`

The theme goes into the app's single `SmzUiBuilder` chain. The chain is exported as a builder, not built: `NgxSmzUiModule.forRoot(builder)` calls `builder.build()` itself, registers `provideSmzTheme(theme)` and sets the theme `defaults`. Do not call `.build()` and do not add `provideSmzTheme` a second time.

```ts
// src/app/globals/smz-ui-config-builder.ts (search the app for `new SmzUiBuilder()`)
import { SmzUiBuilder } from '@ngx-smz/core';
import { appTheme } from '../app.theme';

export const UiBuilder: SmzUiBuilder = new SmzUiBuilder()
  .setApplicationName('My app')
  .setTheme(appTheme)
  .authentication()        // sub-builders return to the root with `.builder`
    .builder;
```

```ts
// src/app/app.config.ts
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { NgxSmzUiModule, buildState } from '@ngx-smz/core';
import { NgxsModule } from '@ngxs/store';
import { UiBuilder } from './globals/smz-ui-config-builder';

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom([
      NgxSmzUiModule.forRoot(UiBuilder),   // before NgxsModule
      NgxsModule.forRoot(buildState()),
    ]),
  ],
};
```

`setTheme` accepts the result of `defineSmzTheme` or the plain definition object. `enableThemeEditor` and `enableEndUserTheme` are methods of the same root builder; call them before entering a sub-builder or after its `.builder`.

### App on the kit alone

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideSmzTheme } from '@ngx-smz/ui-kit';
import { appTheme } from './app/app.theme';

bootstrapApplication(AppComponent, { providers: [provideSmzTheme(appTheme)] });
```

`provideSmzTheme` applies the theme in an app initializer and provides the theme `defaults` to the components.

### First paint

Both wirings apply the theme at runtime: `SmzThemeService.setTheme` writes a `<style id="smz-theme">` in `<head>` during app initialization. Until then the page shows `themes/default.css`. To have the app theme on first paint, add the build-time CSS of step 5. That CSS holds token variables only. Two things are not in it and are set by attributes on `<html>`:

- Density. `themes/default.css` defines `:root[data-smz-density='compact']` and `:root[data-smz-density='comfortable']`; `normal` is the absence of the attribute. At startup `setTheme` sets the attribute from the theme's `density` and removes it when the density is `normal`. For first paint, write the same value in `src/index.html`: `<html data-smz-density="compact">`. Keep it equal to `density` in the theme file.
- Mode. Dark values apply under `:root[data-smz-mode='dark']`, `:root.app-dark` or `:root.dark`. `SmzThemeService.setMode('dark')` sets `data-smz-mode="dark"` and the class `app-dark`; `setMode('light')` sets `data-smz-mode="light"` and removes `app-dark`. At startup the service reads the mode from `<html>` (any of the three markers means dark) and does not change it. For a dark first paint, write `<html data-smz-mode="dark" class="app-dark">` in `index.html` or set both from an inline script there. The kit does not read `prefers-color-scheme`; the app decides.

`defaults` are never in CSS; they exist only after bootstrap, which is when components render.

## Theme file reference

| Key | Meaning |
|---|---|
| `extends` | A resolved theme to start from: another `defineSmzTheme` result or a preset (`smzDefaultPreset`, `smzLegacyPrimePreset`, `smzAthenaPreset`, `smzHephaestusPreset`). Omitted: the default preset. |
| `semantic.light`, `semantic.dark`, `components.light`, `components.dark` | Values for one mode only. Values outside these keys apply to both modes. Precedence: in one definition a `light`/`dark` value beats the same token at the layer root for that mode, whatever the key order; with `extends`, a child value (root or mode) overrides the parent in the modes it covers. |
| `density` | Control height and padding preset. |
| `base.rootFontSize`, `base.scale` | Convert and scale `rem` dimensions. |
| `defaults` | Default inputs per component (next table). Unknown keys are ignored without error. `defaults` reach components only through `provideSmzTheme` or `SmzUiBuilder.setTheme`, not through CSS. An input set on the component or in the call always wins over the default. |

### `defaults`: which key drives which component

| Key | Drives | Values |
|---|---|---|
| `button` | `smzButton` | `severity`, `variant`, `size`, `rounded` |
| `badge`, `tag`, `message` | the component of the same name | `severity` (`tag` also `rounded`) |
| `input`, `selectButton` | the component of the same name | `size` |
| `confirmDialog` | The kit confirmation only: `SmzConfirmationService.confirm(...)` from `@ngx-smz/ui-kit` | `rejectSeverity` (built-in `'secondary'`), `rejectVariant` (`'outlined'`), `acceptSeverity` (`'primary'`) |
| `dialog.closeButtonVariant` | The close (X) button of the kit dialog: `<ui-dialog>` and dialogs opened with the kit `SmzDialogService`, which includes the kit confirmation | `'text'` (built-in) or `'outlined'`; anything else falls back to `'text'` |
| `dialog.cancelButtonVariant`, `dialog.cancelButtonSeverity` | The Cancel button in the footer of `@ngx-smz/core` dynamic dialogs: `SmzDialogBuilder`, `SmzDialogsService.open`, and the core confirmations (`showConfirmation`, the `Confirmation` preset) | variant `'solid'`, `'outlined'` (built-in) or `'text'`; severity is a button severity, unset by default. Ignored when the call, a preset or the app's dialogs configuration sets `builtInButtons.cancelClass` (search the app for `cancelClass`) |
| `form.checkbox.labelPosition` | The name of a standalone checkbox in `@ngx-smz/core` forms (`SmzFormBuilder`, server UI definitions). Shown once, with the required `*` and the help and warning icons; the validation message stays below | `'inline'` (built-in, beside the box) or `'above'` (above the box, like other fields); anything else is ignored. The field wins: `hideLabel()` puts the name beside the box, `useLabel(text)` puts the name above and `text` beside the box, `setLabelPosition(...)` (control property `labelPosition`) picks the position for that field |

Confirmation dialogs of `@ngx-smz/core` are dynamic dialogs: they read `defaults.dialog.cancelButton*` and ignore `defaults.confirmDialog`. To restyle both kinds of confirmation, set both keys.

```ts
defaults: {
  confirmDialog: { rejectVariant: 'text', acceptSeverity: 'danger' },
  dialog: { closeButtonVariant: 'outlined', cancelButtonVariant: 'text', cancelButtonSeverity: 'secondary' },
},
```

### Theme as JSON

`smz-theme build theme.json` accepts the same object as `defineSmzTheme`, as JSON:

```json
{
  "$schema": "./node_modules/@ngx-smz/ui-kit/tokens/theme.schema.json",
  "name": "my-app",
  "extends": "default",
  "semantic": {
    "radius": { "control": "0.25rem" },
    "light": { "color": { "primary": { "default": "#0f766e" } } },
    "dark": { "color": { "primary": { "default": "#5eead4" } } }
  },
  "components": { "table": { "row": { "selected": { "background": "{color.surface.3}" } } } },
  "density": "compact",
  "base": { "rootFontSize": 16, "scale": 1 },
  "defaults": { "button": { "variant": "outlined" } }
}
```

- Keys: `$schema` (ignored by the CLI), `name`, `extends`, `primitive`, `semantic`, `components`, `density`, `base` (`rootFontSize`, `scale`: numbers), `defaults`. All optional. Token values are strings.
- `extends` is a preset name, not an object: `"default"`, `"legacyPrime"`, `"athena"` or `"hephaestus"`. Another name fails the build.
- Validate with the CLI: `npx smz-theme build theme.json` exits non-zero on an unknown token path or reference. The package has no schema validator; `theme.schema.json` is for editors and for a validator you supply. The CLI does not report an unknown top-level key or a wrong `density`; the schema does.
- The CLI only compiles a JSON theme to CSS, which carries no `defaults` and selects no density. `setTheme` and `provideSmzTheme` take a `defineSmzTheme` result or definition object, where `extends` is a theme object (`smzAthenaPreset`), not a name. Prefer a `.ts` theme file when the app applies the theme at runtime.

The JSON for `smz-theme apply` is a different, flat shape: see "Apply a JSON exported by the editor".

Runtime API (`SmzThemeService`, injectable): `setTheme`, `patch`, `setMode('light' | 'dark')`, `setDensity`, `setScale`, `resolve(path)`, and the signals `theme` and `mode`. Mode and density are attributes on `<html>` (see "First paint").

Scoped theme: import `SmzThemeDirective` and write `<section [smzTheme]="{ semantic: { radius: { control: '0' } } }" smzThemeMode="dark">`. Overlays opened from inside the section inherit it. With `smzThemeMode`, the scope declares that mode's values and wins over the app mode either way (light scope in a dark app, dark scope in a light app); a partial definition without `extends` then starts from the app theme. Without it, the scope follows the root mode.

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

Accepted shape (this is not the `smz-theme build` JSON and `theme.schema.json` does not describe it):

- `overrides` (required, object): token path of any layer, without the layer key, mapped to a string (both modes) or to `{ "light"?, "dark"? }` with at least one mode.
- `name` (optional string), `density` (optional: `"compact"`, `"normal"`, `"comfortable"`), `base` (optional, only `{ "scale": <number above 0> }`; `rootFontSize` is refused here).
- `extends`, `defaults`, `$schema` and any other key are not applied.

The theme file must be `.ts`, `.mts`, `.js` or `.mjs`. `--out <file>` writes to another file. The command needs no `esbuild`: it reads the theme file as text and rewrites only the object of its single `defineSmzTheme({ … })` call; comments inside that object are lost. It refuses, and writes nothing, on an unknown token path, an invalid value, or when the object contains a spread, a call, an array or a template with `${…}`. Values may name top-level literal constants (`const WINE = '#970c10'`) and `extends` may name an identifier.

### End-user theme

Lets a user of the app change only what the app releases. Preferences are stored per browser by default (`localStorage`), or wherever a custom `store` puts them, and applied after startup (see the end of this section).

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

What a user's choice changes (`SmzEndUserThemeService.setToken(path, value)`):

- Only the released token itself. Nothing is derived: with `color.primary.default` released, `color.primary.hover`, `color.primary.active`, `color.primary.contrast` and `color.focus` keep the values of the app theme. Tokens that reference `{color.primary.default}` follow it. To let the user move the whole set, release each token, or make the others reference it in the app theme (`hover: 'color-mix(in srgb, {color.primary.default} 85%, black)'`).
- Only the mode on screen. A semantic or component token is stored for the current mode; the other mode keeps its value. A primitive is stored for both.
- A colour must be a literal colour or a reference to one; `color-mix(…)` and `var()` are refused.
- Contrast: after the change, every pair declared with `contrast` in `tokens.json` is measured in the affected mode. If a pair falls below 4.5:1 and is worse than in the app theme, the value is not applied. The panel offers the nearest tone of the same hue that passes, and under `'confirm'` also "use anyway"; under `'block'` the user can only take the suggested tone or cancel. A pair already below AA in the app theme is not held against the user.
- `mode`, `density` and `scale`, when released, go through `SmzThemeService` (`setMode`, `setDensity`, `setScale`); the scale is limited to 0.9 to 1.2.
- Token preferences are written to their own `<style id="smz-theme-user">` after the app theme's style element. The app theme object is not modified.

When it is applied: the stored choice is read after bootstrap, in an app initializer that does not block startup (the service is loaded lazily and `store.load()` is asynchronous), and it is applied once the store has answered and the claim check has passed. Before that, including the first paint and any build-time CSS, the user sees the app theme and the app's mode and density; a customised user then sees the page switch. The library offers no way to apply the stored choice before bootstrap. Do not promise a flash-free start for customised users, and do not hand-write `--smz-*` variables in `index.html` to imitate one.

## Verify with the gallery

The reference gallery renders every component in every variant and state with the app's theme. It ships in `@ngx-smz/core`, not in the kit.

After `npm install` of a new version of the libraries, restart a running `ng serve`: a dev server that was already running keeps serving the previous JavaScript of the library (the CSS updates), which gives false results when checking a fix.

1. Check that the app's routes contain the gallery. If not, add:

```ts
{ path: 'design-system/gallery', loadChildren: () => import('@ngx-smz/core').then((m) => m.SMZ_DESIGN_SYSTEM_GALLERY_ROUTES) }
```

2. Find the page id of the token you changed:
   - Take the group from the token's `components` field in `tokens.json` (`["select-button"]`). It is the first path segment in kebab-case (`selectButton.*` is `select-button`).
   - Look the group up in the top-level `galleryEntries`. Present with ids: use those (`table` is `["smz-tables"]`; `layout` is `["layout-shell", "layout-topbar", "layout-menu", "layout-footer"]`; `dynamic-dialog` has three). Absent: the id is the group name itself (`select-button`).
   - The `layout-*` pages come from `@ngx-smz/layout` and exist only when the app registers them: `{ provide: SMZ_GALLERY_ENTRIES, multi: true, useValue: SMZ_LAYOUT_GALLERY_ENTRIES }` (`SMZ_GALLERY_ENTRIES` from `@ngx-smz/core`, `SMZ_LAYOUT_GALLERY_ENTRIES` from `@ngx-smz/layout`).
   - Present with an empty list: the group has no gallery page. Today that is `access` only; verify those tokens in the app's own access pages and say the gallery does not cover them.
   - Semantic tokens have no `components` field: they affect many components. Check a few pages that use them (`button`, `input`, `smz-tables`).
3. Open `/design-system/gallery/<id>` in light and dark mode and confirm the change. Scenes that open an overlay use `?scene=<name>`. The gallery does not show what depends on viewport width (the mobile topbar menu): check that in the app at a width below 992px.
4. When you change a colour that carries text, check contrast (next section).

## Contrast

Tokens with a `contrast` field in `tokens.json` name the background they must reach WCAG AA (4.5:1) against, for example `color.primary.contrast` against `color.primary.default`.

What is checked for you:

- In a development build, `SmzThemeService.setTheme` (so also `provideSmzTheme` and `SmzUiBuilder.setTheme`) logs one `console.warn` per failing pair: `[smz-theme] contraste abaixo de AA (3.12:1, mínimo 4.5:1) no modo claro: "color.primary.contrast" sobre "color.primary.default".` Only pairs with a `contrast` field are measured, only those the app theme introduced or made worse than the default preset, and a pair is skipped when either side is not a literal colour after references are resolved (`color-mix(…)`). Read the browser console after applying the theme.
- `smz-theme build` does not check contrast. Production builds do not warn.
- No `layout.*` or other component token has a `contrast` field. Pairs you create with component tokens (a topbar background and its text) are never checked: measure them yourself.

Measure a pair with the engine. Signatures (exported by `@ngx-smz/ui-kit` and by `tokens/theme-engine.cjs`):

```ts
interface SmzRgba { r: number; g: number; b: number; a: number }       // channels 0-255, alpha 0-1
function smzParseColor(input: string): SmzRgba | null;                  // hex (3, 4, 6, 8 digits), rgb()/rgba(), "37 99 235", white, black; null for var(), color-mix(), oklch(), other names
function smzContrastRatio(foreground: SmzRgba, background: SmzRgba): number;   // 1 to 21; a translucent foreground is composited on the background
function smzLiteralTokenValue(theme: SmzTheme, path: string, mode: 'light' | 'dark'): string;   // token value with references resolved
const SMZ_CONTRAST_AA = 4.5;
```

```js
const { smzParseColor, smzContrastRatio, SMZ_CONTRAST_AA } = require('@ngx-smz/ui-kit/tokens/theme-engine.cjs');
const text = smzParseColor('#ffffff');
const background = smzParseColor('#0f766e');
console.log(text && background ? smzContrastRatio(text, background) >= SMZ_CONTRAST_AA : 'not a literal colour');   // true (5.47)
```

Check both modes. `smzParseColor` returns `null` for anything only the browser can resolve; do not pass that to `smzContrastRatio`.

## Change a background together with what sits on it

A background token and the tokens drawn on it do not follow each other. Their defaults reference neutral semantic colours (`{color.fg.default}`, `{color.surface.3}`), which stop working when the background becomes a brand colour. When you set a background, list every token rendered on that surface in `tokens.json` (same path prefix) and set them in the same edit, for both modes.

Worked example: a topbar in the primary colour (`<app-layout>` of `@ngx-smz/layout`).

| Token | Default | Role on the topbar |
|---|---|---|
| `layout.topbar.background` | `{color.surface.1}` | the surface |
| `layout.topbar.brand.color` | `{color.fg.default}` | logo text and app name |
| `layout.topbar.title.color` | `{color.fg.default}` | page title |
| `layout.topbar.action.color` | `{color.fg.default}` | action icons, menu buttons |
| `layout.topbar.profile.color` | `{color.fg.default}` | profile message and user name |
| `layout.topbar.action.hover.background` | `{color.surface.3}` | background of an action under the pointer |
| `layout.topbar.separator.borderColor` | `{color.line.default}` | vertical separator after the brand |
| `layout.focus.outlineColor` | `{color.focus}` | focus outline of the logo, the actions and the profile text |
| `layout.focus.shadow` | `none` | focus shadow of the same elements; also used, inset, by sidebar menu items |

```ts
components: {
  layout: {
    topbar: {
      background: '{color.primary.default}',
      brand: { color: '{color.primary.contrast}' },
      title: { color: '{color.primary.contrast}' },
      action: {
        color: '{color.primary.contrast}',
        hover: { background: 'color-mix(in srgb, {color.primary.contrast} 16%, transparent)' },
      },
      profile: { color: '{color.primary.contrast}' },
      separator: { borderColor: 'color-mix(in srgb, {color.primary.contrast} 30%, transparent)' },
    },
    focus: { outlineColor: '{color.primary.contrast}' },
  },
},
```

Limits of this example, from the layout stylesheet:

- Mobile menu. Below 992px the right-hand actions move into a floating panel. The panel has no token of its own: its background is the semantic `color.surface.2`, its border `color.line.default`, its shadow `layout.floating.shadow`. The actions inside it still use `layout.topbar.action.color` and `layout.topbar.action.hover.background`. One value of `layout.topbar.action.color` therefore has to be readable on `layout.topbar.background` and on `color.surface.2`. A white icon colour on a white panel is the usual failure; no token separates the two cases, so pick a colour that passes on both or report the limit.
- `layout.focus.*` is shared: the outline colour applies to every topbar element, and `layout.focus.shadow` also to sidebar menu items, which sit on `layout.sidebar.background`.
- A highlighted action (`layout-topbar-action-highlight`) uses `color.primary.default` with `color.primary.contrast` and has no token; on a primary topbar it has no visible background.
- `layout.mask.background` (the mask over the content while the mobile sidebar is open) and `layout.sidebar.*`, `layout.menu.*` belong to the sidebar surface, not the topbar: apply the same rule there when you change `layout.sidebar.background` (`layout.menu.group.color`, `layout.menu.item.color`, `layout.menu.item.hover.background`, `layout.menu.item.active.color`).

The same rule applies to any component: for `button.solid.primary.background` look at the sibling `color`, `hover.*` and `active.*` tokens; for a semantic surface look at the `contrast` pairs.

## Never

- Never write CSS selectors against internal classes or DOM of the libraries (`.p-*`, `ui-*` element internals, Tailwind classes in templates, `::ng-deep`). They change without notice. `data-smz-part` attributes mark stable parts for structural needs only, not for colour, radius or font.
- Never hard-code a colour, radius, shadow or font size in app CSS to restyle a library component. Set the token.
- Never set `--smz-*` variables by hand in app stylesheets or in `style` attributes. Set the token in the theme file, which keeps both modes, scopes and legacy aliases consistent.
- Never edit files under `node_modules/@ngx-smz/`, and never copy `themes/default.css` into the app.
- Never invent a token path. If `tokens.json` has no token for the change, say so and stop; do not fall back to a selector override.
- Never add `!important` or raise specificity to beat the kit.
- Never use the legacy variables (`--surface-*`, `--text-color`, `--primary-color`) or the RGB channel variables (`--smz-color-*`) in code you write. They are aliases that will be removed in 22.0. The `--smz-color-*` lines inside the output of `smz-theme build` and inside `themes/default.css` are generated by the engine and are expected; leave them alone (see "Token model").
- Never reference a later layer (a semantic token cannot reference a component token).
- Never change a text colour or its background alone when the pair is listed under `contrast`, and never change a component background without the tokens drawn on it.
- Never set `data-smz-density` in `index.html` to a value different from `density` in the theme file: the runtime replaces it at startup.

## Known limits

- `smz-theme` has three commands: `build <theme-file>` (`--out <file>`, `--export <name>`, `--full`, `--scope <selector>`), `migrate <theme.css>` (`--out`, `--name`, `--export`; `migrate --overrides <sheet.css|scss>` only reports) and `apply <theme.json> <app.theme.ts>` (`--out <file>`). `build` needs `esbuild` resolvable from the current working directory for `.ts`/`.js` input (the Angular CLI installs it in the app); `.json` input, `migrate` and `apply` need nothing. All CLI output is in Portuguese.
- There is no command to validate, list tokens or compare versions, and no JSON Schema validator in the package. To validate, run `build`.
- A theme in `.json` takes a preset name in `"extends"`: `"default"`, `"legacyPrime"`, `"athena"` or `"hephaestus"`.
- The CSS from `smz-theme build` carries no `defaults` and does not select a density or a mode: those are `data-smz-density` and `data-smz-mode` on `<html>` (see "First paint").
- The end-user theme is applied after bootstrap only. Nothing applies a stored user choice before the first paint.
- The end-user mode derives nothing from a chosen colour: hover, active, contrast and focus tokens change only if released or if the app theme makes them reference the chosen token.
- For the app theme file, contrast is checked only for tokens with a `contrast` field (six semantic pairs), only in development builds, and only as a console warning. Component pairs such as the topbar are not checked.
- The mobile topbar menu has no tokens of its own: it uses `color.surface.2`, `color.line.default` and `layout.floating.shadow`.
- The legacy layouts of `@ngx-smz/core` (`athena`, `new-athena`, `hephaestus`) do not read the theme file. `layout.*` tokens apply to `<app-layout>` from `@ngx-smz/layout`.
- The theme editor exists in development builds only (unless `allowInProduction: true`), and writes the theme file directly only in browsers with the File System Access API.
- `defaults.dialog.closeButtonVariant` does not reach the close button of `@ngx-smz/core` dialogs (`SmzDialogBuilder`); style that one with `dynamicDialog.action.*` tokens.
- There is no token diff command. To compare two versions, diff their `tokens/tokens.json` by `path`.

## Workarounds and reporting

Do not patch around `@ngx-smz/ui-kit` from the app. A defect fixed from outside stays hidden from the library and returns in every app that uses it.

Stop and decide who owns the fix before you write any of these in the app, aimed at something this package renders or exports:

- CSS against the package's internal DOM or classes (`.p-*`, `.smz-*`, `[data-smz-part]`, `smz-*` / `ui-*` tag selectors), `::ng-deep`, `ViewEncapsulation.None` or `!important`.
- A hand-written `--smz-*` variable instead of a token in the theme file.
- `as any`, `@ts-ignore` or a private member to reach something the public API does not expose.
- `setTimeout`, `detectChanges()` or a `MutationObserver` that compensates for the package's timing or DOM.
- `patch-package`, a copy of a library component, or a wrapper that reimplements what the component should do.

Who owns it:

| Situation | Owner | Do |
|---|---|---|
| The app follows this document and the result contradicts it, the types or the previous version | library (bug) | Report it |
| No token, input, option or extension point exists for something another app would also need | library (gap) | Report it |
| This document is wrong or silent and led to the wrong usage | library (docs) | Report it |
| Wiring, peer dependency versions, the app's global CSS, data, or a business rule | app | Fix the app |
| Fixed in a newer published version | app | Upgrade |

Report at <https://github.com/smarza/ng-smz/issues> (public repository: no e-mail, secret, internal URL, customer data or proprietary code). Include the requesting project, the developer, installed versions of the three packages, the use case, expected and actual behaviour with measurements, a minimal reproduction with the public API, the probable cause, the current workaround and the impact.

The `smz` agent plugin does this triage, writes the report and opens the issue. It works in Claude Code, Cursor and GitHub Copilot:

```text
claude plugin marketplace add smarza/ng-smz
claude plugin install smz@ng-smz
```

Guide (Portuguese): <https://github.com/smarza/ng-smz/blob/main/docs/agente-smz-para-consumidores.md>.

If a workaround is unavoidable while the issue is open, keep it to the smallest scope and mark it: `// TODO(lib): smarza/ng-smz#<issue> — remove when <condition>`.
