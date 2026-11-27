import { SMZ_THEME_PRESETS, SmzTheme, SmzThemeMode, SmzTokenLayer, smzFindToken } from '@ngx-smz/ui-kit';
import { SmzThemeEditorChange, SmzThemeEditorDraft } from '../theme-editor.models';

/** Before and after of a changed token. `mode` is `null` when both modes changed from the same value to the same value. */
export interface SmzThemeChangeValue {
  mode: SmzThemeMode | null;
  before: string;
  after: string;
}

/** One changed token in the "Alterações" tab. */
export interface SmzThemeChangeRow {
  path: string;
  /** `true` for a colour token: the row shows a swatch of each value. */
  isColor: boolean;
  values: SmzThemeChangeValue[];
}

/** Changed tokens shown together: one component, or the whole primitive or semantic layer. */
export interface SmzThemeChangeGroup {
  /** Component name (`button`) or layer name (`semantic`, `primitive`). */
  key: string;
  layer: SmzTokenLayer;
  rows: SmzThemeChangeRow[];
}

const LAYER_ORDER: SmzTokenLayer[] = ['semantic', 'primitive', 'component'];

/**
 * Groups the diff as the "Alterações" tab shows it: semantic tokens, primitive tokens, then one group per
 * component. The two modes of a token collapse into one line when they share the before and the after value.
 */
export function smzGroupThemeChanges(changes: readonly SmzThemeEditorChange[]): SmzThemeChangeGroup[] {
  const groups = new Map<string, SmzThemeChangeGroup>();
  const rows = new Map<string, SmzThemeChangeRow>();
  for (const change of changes) {
    const key = change.layer === 'component' ? change.group : change.layer;
    let group = groups.get(key);
    if (group == null) {
      group = { key, layer: change.layer, rows: [] };
      groups.set(key, group);
    }
    let row = rows.get(change.path);
    if (row == null) {
      row = { path: change.path, isColor: smzFindToken(change.path)?.$type === 'color', values: [] };
      rows.set(change.path, row);
      group.rows.push(row);
    }
    row.values.push({ mode: change.mode, before: change.before, after: change.after });
  }
  for (const row of rows.values()) {
    const [first, second] = row.values;
    if (second != null && first.before === second.before && first.after === second.after) row.values = [{ mode: null, before: first.before, after: first.after }];
  }

  return Array.from(groups.values()).sort((a, b) => LAYER_ORDER.indexOf(a.layer) - LAYER_ORDER.indexOf(b.layer) || a.key.localeCompare(b.key));
}

/** A copy of the draft without the given token paths (reset of a whole layer as a single history entry). */
export function smzDraftWithoutPaths(draft: SmzThemeEditorDraft, paths: readonly string[]): SmzThemeEditorDraft {
  const drop = new Set(paths);
  const overrides: SmzThemeEditorDraft['overrides'] = {};
  for (const [path, override] of Object.entries(draft.overrides)) if (!drop.has(path)) overrides[path] = { ...override };

  return { ...draft, overrides };
}

/** `1 alteração`, `3 alterações`. */
export function smzCountLabel(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

/** Name of the preset a theme is (`athena`), or `null` for a theme that is not one of `SMZ_THEME_PRESETS`. */
export function smzPresetNameOf(theme: SmzTheme, presets: Readonly<Record<string, SmzTheme>> = SMZ_THEME_PRESETS): string | null {
  for (const [name, preset] of Object.entries(presets)) if (preset === theme) return name;

  return null;
}

/** Identifier a preset is exported with by `@ngx-smz/ui-kit`: `athena` -> `smzAthenaPreset`. */
export function smzPresetIdentifier(name: string): string {
  return `smz${name.charAt(0).toUpperCase()}${name.slice(1)}Preset`;
}

/** Last segment of a file path: `src/app/app.theme.ts` -> `app.theme.ts`. */
export function smzFileBaseName(path: string): string {
  return path.split(/[\\/]/).pop() || path;
}

const pad = (value: number): string => String(value).padStart(2, '0');

/** `18:42`, in local time. Empty for an invalid date. */
export function smzFormatClock(date: Date | string | null | undefined): string {
  const value = typeof date === 'string' ? new Date(date) : date;
  if (value == null || Number.isNaN(value.getTime())) return '';

  return `${pad(value.getHours())}:${pad(value.getMinutes())}`;
}

/** `26/11/2026 às 18:42`, in local time. Empty for an invalid date. */
export function smzFormatDateTime(date: Date | string | null | undefined): string {
  const value = typeof date === 'string' ? new Date(date) : date;
  if (value == null || Number.isNaN(value.getTime())) return '';

  return `${pad(value.getDate())}/${pad(value.getMonth() + 1)}/${value.getFullYear()} às ${smzFormatClock(value)}`;
}
