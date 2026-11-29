import { SMZ_THEME_MODES, SmzTheme, SmzThemeDefinition, SmzThemeMode, SmzTokenLayer, SmzTokenOverride, defineSmzTheme, smzFindToken, smzRawTokenValue } from '@ngx-smz/ui-kit';
import { SmzThemeEditorChange, SmzThemeEditorDiff, SmzThemeEditorDraft, SmzThemeEditorIssue, SmzThemeEditorScope } from '../theme-editor.models';
import { smzThemeEditorIssue } from './theme-editor-validate';

/** Key of each layer in the theme file (`defineSmzTheme({ primitive, semantic, components })`). */
export const SMZ_THEME_LAYER_KEYS: Record<SmzTokenLayer, 'primitive' | 'semantic' | 'components'> = {
  primitive: 'primitive',
  semantic: 'semantic',
  component: 'components',
};

/** Plain nested object of a theme file layer. */
export interface SmzThemeTree {
  [key: string]: SmzThemeTree | string | number;
}

export function smzEmptyDraft(): SmzThemeEditorDraft {
  return { overrides: {} };
}

export function smzDraftIsEmpty(draft: SmzThemeEditorDraft): boolean {
  return Object.keys(draft.overrides).length === 0 && draft.density == null && draft.scale == null;
}

/** Deep copy of a draft without empty overrides, so two equal drafts serialize to the same text. */
export function smzCloneDraft(draft: SmzThemeEditorDraft): SmzThemeEditorDraft {
  const overrides: Record<string, SmzTokenOverride> = {};
  for (const [path, override] of Object.entries(draft.overrides)) {
    const copy: SmzTokenOverride = {};
    for (const mode of SMZ_THEME_MODES) if (override[mode] != null) copy[mode] = override[mode];
    if (Object.keys(copy).length > 0) overrides[path] = copy;
  }

  return { overrides, ...(draft.density != null ? { density: draft.density } : {}), ...(draft.scale != null ? { scale: draft.scale } : {}) };
}

export function smzDraftsEqual(a: SmzThemeEditorDraft, b: SmzThemeEditorDraft): boolean {
  return smzSerializeDraft(a) === smzSerializeDraft(b);
}

/** Stable text of a draft (sorted paths), used to compare drafts and to mark what was saved. */
export function smzSerializeDraft(draft: SmzThemeEditorDraft): string {
  const clean = smzCloneDraft(draft);
  const overrides = Object.fromEntries(Object.keys(clean.overrides).sort().map((path) => [path, clean.overrides[path]]));

  return JSON.stringify({ overrides, density: clean.density ?? null, scale: clean.scale ?? null });
}

/** Modes a scope writes to. Primitives have no per-mode value in the theme file: they always take both. */
export function smzScopeModes(path: string, scope: SmzThemeEditorScope): SmzThemeMode[] {
  if (scope === 'both' || smzFindToken(path)?.layer === 'primitive') return [...SMZ_THEME_MODES];

  return [scope];
}

/** New draft with a token value set for the modes of `scope`. Does not validate (see `smzValidateTokenValue`). */
export function smzDraftSetToken(draft: SmzThemeEditorDraft, path: string, value: string, scope: SmzThemeEditorScope = 'both'): SmzThemeEditorDraft {
  const next = smzCloneDraft(draft);
  const override: SmzTokenOverride = { ...(next.overrides[path] ?? {}) };
  for (const mode of smzScopeModes(path, scope)) override[mode] = value;
  next.overrides[path] = override;

  return next;
}

/** New draft without the override of a token, for the modes of `scope`. */
export function smzDraftResetToken(draft: SmzThemeEditorDraft, path: string, scope: SmzThemeEditorScope = 'both'): SmzThemeEditorDraft {
  const next = smzCloneDraft(draft);
  const override: SmzTokenOverride = { ...(next.overrides[path] ?? {}) };
  for (const mode of smzScopeModes(path, scope)) delete override[mode];
  if (Object.keys(override).length > 0) next.overrides[path] = override;
  else delete next.overrides[path];

  return next;
}

/** `true` when `path` is the group itself or sits under it: `button` covers `button.solid.primary.background`. */
export function smzPathInGroup(path: string, group: string): boolean {
  return path === group || path.startsWith(`${group}.`);
}

/**
 * New draft without the overrides under a path prefix: a component (`button`) or any group (`color.primary`).
 * With `layer`, only the tokens of that layer leave the draft.
 */
export function smzDraftResetGroup(draft: SmzThemeEditorDraft, group: string, layer?: SmzTokenLayer): SmzThemeEditorDraft {
  const next = smzCloneDraft(draft);
  for (const path of Object.keys(next.overrides)) {
    if (smzPathInGroup(path, group) && (layer == null || smzFindToken(path)?.layer === layer)) delete next.overrides[path];
  }

  return next;
}

/** Drops what equals the base theme, so a value typed back to the original stops counting as a change. */
export function smzPruneDraft(base: SmzTheme, draft: SmzThemeEditorDraft): SmzThemeEditorDraft {
  const next = smzCloneDraft(draft);
  for (const [path, override] of Object.entries(next.overrides)) {
    const item = smzFindToken(path);
    // A path outside the catalog cannot be applied: it leaves the draft too.
    if (item != null) for (const mode of SMZ_THEME_MODES) if (override[mode] != null && override[mode] === smzRawTokenValue(base, item, mode)) delete override[mode];
    if (item == null || Object.keys(override).length === 0) delete next.overrides[path];
  }
  if (next.density === base.density) delete next.density;
  if (next.scale === base.base.scale) delete next.scale;

  return next;
}

function setInTree(tree: SmzThemeTree, segments: string[], value: string): void {
  let node = tree;
  for (const segment of segments.slice(0, -1)) {
    const child = node[segment];
    if (child == null || typeof child !== 'object') node[segment] = {};
    node = node[segment] as SmzThemeTree;
  }
  node[segments[segments.length - 1]] = value;
}

/**
 * Theme file object of a draft: only what the draft changes, in the shape `defineSmzTheme` takes.
 * A value equal in both modes goes to the layer root; a value of one mode goes under `light` or `dark`.
 * Unknown paths are left out.
 */
export function smzDraftToDefinition(draft: SmzThemeEditorDraft, name?: string): SmzThemeDefinition {
  const layers: Partial<Record<'primitive' | 'semantic' | 'components', SmzThemeTree>> = {};
  for (const [path, override] of Object.entries(draft.overrides)) {
    const item = smzFindToken(path);
    if (item == null) continue;
    const layer = (layers[SMZ_THEME_LAYER_KEYS[item.layer]] ??= {});
    const segments = path.split('.');
    if (override.light != null && override.light === override.dark) {
      setInTree(layer, segments, override.light);
      continue;
    }
    for (const mode of SMZ_THEME_MODES) {
      const value = override[mode];
      if (value != null) setInTree(layer, [mode, ...segments], value);
    }
  }
  const definition: Record<string, unknown> = {};
  if (name != null) definition['name'] = name;
  for (const key of ['primitive', 'semantic', 'components'] as const) if (layers[key] != null) definition[key] = layers[key];
  if (draft.scale != null) definition['base'] = { scale: draft.scale };
  if (draft.density != null) definition['density'] = draft.density;

  return definition as SmzThemeDefinition;
}

/**
 * The base theme with the draft on top. `defineSmzTheme` throws for a path or reference outside the catalog;
 * here that becomes an issue and the base theme is returned unchanged.
 */
export function smzDraftToTheme(base: SmzTheme, draft: SmzThemeEditorDraft): { theme: SmzTheme; issues: SmzThemeEditorIssue[] } {
  if (smzDraftIsEmpty(draft)) return { theme: base, issues: [] };
  try {
    return { theme: defineSmzTheme({ ...smzDraftToDefinition(draft), extends: base }), issues: [] };
  }
  catch (error) {
    return { theme: base, issues: [smzThemeEditorIssue('theme-rejected', error instanceof Error ? error.message : String(error))] };
  }
}

/** What the draft changes against the base theme, token by token and mode by mode, in catalog path order. */
export function smzDiffDraft(base: SmzTheme, draft: SmzThemeEditorDraft): SmzThemeEditorDiff {
  const tokens: SmzThemeEditorChange[] = [];
  for (const path of Object.keys(draft.overrides).sort()) {
    const item = smzFindToken(path);
    if (item == null) continue;
    for (const mode of SMZ_THEME_MODES) {
      const after = draft.overrides[path][mode];
      const before = smzRawTokenValue(base, item, mode);
      if (after != null && after !== before) tokens.push({ path, layer: item.layer, group: path.split('.')[0], mode, before, after });
    }
  }
  const diff: SmzThemeEditorDiff = { tokens };
  if (draft.density != null && draft.density !== base.density) diff.density = { before: base.density, after: draft.density };
  if (draft.scale != null && draft.scale !== base.base.scale) diff.scale = { before: base.base.scale, after: draft.scale };

  return diff;
}

/** Number of changed tokens (a token changed in both modes counts once) plus density and scale. */
export function smzCountChanges(diff: SmzThemeEditorDiff): number {
  return new Set(diff.tokens.map((change) => change.path)).size + (diff.density != null ? 1 : 0) + (diff.scale != null ? 1 : 0);
}
