import { SMZ_THEME_MODES, SmzDensity, SmzTheme, SmzTokenOverride, SmzTokenType, smzFindToken, smzThemeToCss } from '@ngx-smz/ui-kit';
import { SmzThemeEditorDraft } from '../theme-editor.models';
import { smzCloneDraft, smzDraftToDefinition, smzDraftToTheme } from './theme-editor-draft';
import { SmzTsPlain, smzRenderTsNode, smzTsFromPlain } from './theme-editor-ts-literal';

export interface SmzThemeTsExportOptions {
  /** Theme name written as `name`. */
  name?: string;
  /** Name of the exported constant. Default: `appTheme`. */
  exportName?: string;
  /** Identifier of the theme the file extends (`smzAthenaPreset`), imported from `extendsFrom`. */
  extends?: string;
  /** Module the `extends` identifier comes from. Default: `@ngx-smz/ui-kit`. */
  extendsFrom?: string;
}

/**
 * Theme file in TypeScript with only what the draft changes:
 *
 * ```ts
 * import { defineSmzTheme } from '@ngx-smz/ui-kit';
 *
 * export const appTheme = defineSmzTheme({
 *   semantic: {
 *     radius: {
 *       control: '0.25rem',
 *     },
 *   },
 * });
 * ```
 */
export function smzExportThemeTs(draft: SmzThemeEditorDraft, options: SmzThemeTsExportOptions = {}): string {
  const node = smzTsFromPlain(smzDraftToDefinition(draft, options.name) as unknown as SmzTsPlain);
  if (options.extends != null && node.kind === 'object') {
    const at = node.entries.findIndex((entry) => entry.key === 'name') + 1;
    node.entries.splice(at, 0, { key: 'extends', value: { kind: 'raw', text: options.extends } });
  }
  const kit = '@ngx-smz/ui-kit';
  const from = options.extendsFrom ?? kit;
  const imports = options.extends == null
    ? [`import { defineSmzTheme } from '${kit}';`]
    : from === kit
      ? [`import { defineSmzTheme, ${options.extends} } from '${kit}';`]
      : [`import { defineSmzTheme } from '${kit}';`, `import { ${options.extends} } from '${from}';`];

  return `${imports.join('\n')}\n\nexport const ${options.exportName ?? 'appTheme'} = defineSmzTheme(${smzRenderTsNode(node)});\n`;
}

/** The JSON `smz-theme apply <tema.json> <app.theme.ts>` takes, plus `density` and `base.scale`, which `apply` ignores. */
export interface SmzThemeApplyJson {
  name?: string;
  overrides: Record<string, string | SmzTokenOverride>;
  density?: SmzDensity;
  base?: { scale: number };
}

/** Object in the `smz-theme apply` format: one text when both modes share the value, `{ light?, dark? }` otherwise. */
export function smzExportThemeApplyObject(draft: SmzThemeEditorDraft, name?: string): SmzThemeApplyJson {
  const clean = smzCloneDraft(draft);
  const overrides: Record<string, string | SmzTokenOverride> = {};
  for (const path of Object.keys(clean.overrides).sort()) {
    const override = clean.overrides[path];
    overrides[path] = override.light != null && override.light === override.dark ? override.light : override;
  }

  return {
    ...(name != null ? { name } : {}),
    overrides,
    ...(clean.density != null ? { density: clean.density } : {}),
    ...(clean.scale != null ? { base: { scale: clean.scale } } : {}),
  };
}

/** JSON text in the `smz-theme apply` format. */
export function smzExportThemeJson(draft: SmzThemeEditorDraft, name?: string): string {
  return `${JSON.stringify(smzExportThemeApplyObject(draft, name), null, 2)}\n`;
}

/** Key of the per-mode values of a token in the DTCG export (`$extensions`). */
export const SMZ_DTCG_MODES_EXTENSION = 'smz.modes';
/** Key of the theme data that is not a token (name, density, scale) in the DTCG export (root `$extensions`). */
export const SMZ_DTCG_THEME_EXTENSION = 'smz.theme';

/** DTCG type of a token: the catalog types carry the DTCG names; `string` has no DTCG type and goes without one. */
const dtcgType = (type: SmzTokenType): string | undefined => (type === 'string' ? undefined : type);

interface DtcgGroup {
  [key: string]: unknown;
}

/**
 * Design Tokens (DTCG) object of a draft: groups by token path, each token with `$type` and `$value` (raw value,
 * references kept as `{path}` aliases). A token with one value per mode has the light value in `$value` and both in
 * `$extensions['smz.modes']`; a token changed in a single mode has only the extension for that mode.
 */
export function smzExportThemeDtcgObject(draft: SmzThemeEditorDraft, name?: string): DtcgGroup {
  const clean = smzCloneDraft(draft);
  const root: DtcgGroup = {};
  for (const path of Object.keys(clean.overrides).sort()) {
    const item = smzFindToken(path);
    if (item == null) continue;
    const override = clean.overrides[path];
    let node = root;
    const segments = path.split('.');
    for (const segment of segments.slice(0, -1)) node = (node[segment] ??= {}) as DtcgGroup;
    const same = override.light != null && override.light === override.dark;
    const type = dtcgType(item.$type);
    node[segments[segments.length - 1]] = {
      ...(type != null ? { $type: type } : {}),
      $value: override.light ?? override.dark,
      ...(same ? {} : { $extensions: { [SMZ_DTCG_MODES_EXTENSION]: Object.fromEntries(SMZ_THEME_MODES.filter((mode) => override[mode] != null).map((mode) => [mode, override[mode]])) } }),
    };
  }
  const theme = { ...(name != null ? { name } : {}), ...(clean.density != null ? { density: clean.density } : {}), ...(clean.scale != null ? { scale: clean.scale } : {}) };
  if (Object.keys(theme).length > 0) root['$extensions'] = { [SMZ_DTCG_THEME_EXTENSION]: theme };

  return root;
}

/** JSON text in the DTCG format. */
export function smzExportThemeDtcg(draft: SmzThemeEditorDraft, name?: string): string {
  return `${JSON.stringify(smzExportThemeDtcgObject(draft, name), null, 2)}\n`;
}

export interface SmzThemeCssExportOptions {
  /** Emits every variable, not only the ones that differ from the default preset. */
  full?: boolean;
  /** Container selector, to apply the theme to a part of the page instead of `:root`. */
  scope?: string;
}

/** CSS variables (`--smz-*`) of the base theme with the draft on top, as `smz-theme build` writes them. */
export function smzExportThemeCss(base: SmzTheme, draft: SmzThemeEditorDraft, options: SmzThemeCssExportOptions = {}): string {
  const { theme } = smzDraftToTheme(base, draft);

  return `/* Tema "${theme.name}" exportado pelo editor de tema. */\n${smzThemeToCss(theme, options)}`;
}
