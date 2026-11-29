import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { SMZ_THEME_PRESETS, defineSmzTheme, smzAthenaPreset } from '@ngx-smz/ui-kit';
import { SmzThemeEditorChange } from '../theme-editor.models';
import {
  smzCountLabel,
  smzDraftWithoutPaths,
  smzFileBaseName,
  smzFormatClock,
  smzFormatDateTime,
  smzGroupThemeChanges,
  smzPresetIdentifier,
  smzPresetNameOf,
} from './theme-editor-workflow.util';

const change = (path: string, layer: SmzThemeEditorChange['layer'], mode: 'light' | 'dark', before: string, after: string): SmzThemeEditorChange => ({
  path,
  layer,
  group: path.split('.')[0],
  mode,
  before,
  after,
});

describe('smzGroupThemeChanges', () => {
  it('groups by layer and by component, semantic first', () => {
    const groups = smzGroupThemeChanges([
      change('button.radius', 'component', 'light', '{radius.control}', '0'),
      change('blue.500', 'primitive', 'light', 'a', 'b'),
      change('radius.control', 'semantic', 'light', '0.375rem', '0'),
      change('color.primary.default', 'semantic', 'dark', '{blue.400}', '{teal.400}'),
      change('accordion.radius', 'component', 'dark', '{radius.control}', '0'),
    ]);

    expect(groups.map((group) => group.key)).toEqual(['semantic', 'primitive', 'accordion', 'button']);
    expect(groups[0].rows.map((row) => row.path)).toEqual(['radius.control', 'color.primary.default']);
  });

  it('collapses the two modes into one line only when before and after are the same', () => {
    const [group] = smzGroupThemeChanges([
      change('radius.control', 'semantic', 'light', '0.375rem', '0'),
      change('radius.control', 'semantic', 'dark', '0.375rem', '0'),
      change('color.primary.default', 'semantic', 'light', '{blue.600}', '{teal.600}'),
      change('color.primary.default', 'semantic', 'dark', '{blue.400}', '{teal.600}'),
    ]);

    expect(group.rows[0].values).toEqual([{ mode: null, before: '0.375rem', after: '0' }]);
    expect(group.rows[1].values.map((value) => value.mode)).toEqual(['light', 'dark']);
  });

  it('marks colour tokens', () => {
    const [group] = smzGroupThemeChanges([change('color.primary.default', 'semantic', 'light', 'a', 'b'), change('radius.control', 'semantic', 'light', 'a', 'b')]);

    expect(group.rows.map((row) => row.isColor)).toEqual([true, false]);
  });
});

describe('smzDraftWithoutPaths', () => {
  it('removes the paths and keeps density, scale and the original untouched', () => {
    const draft = { overrides: { 'radius.control': { light: '0' }, 'button.radius': { dark: '0' } }, density: 'compact' as const, scale: 1.1 };
    const next = smzDraftWithoutPaths(draft, ['radius.control']);

    expect(next).toEqual({ overrides: { 'button.radius': { dark: '0' } }, density: 'compact', scale: 1.1 });
    expect(Object.keys(draft.overrides)).toHaveLength(2);
  });
});

describe('labels', () => {
  it('pluralizes', () => {
    expect(smzCountLabel(1, 'alteração', 'alterações')).toBe('1 alteração');
    expect(smzCountLabel(0, 'alteração', 'alterações')).toBe('0 alterações');
    expect(smzCountLabel(7, 'alteração', 'alterações')).toBe('7 alterações');
  });

  it('finds the preset of a theme by identity', () => {
    expect(smzPresetNameOf(smzAthenaPreset)).toBe('athena');
    expect(smzPresetNameOf(SMZ_THEME_PRESETS['default'])).toBe('default');
    expect(smzPresetNameOf(defineSmzTheme({ name: 'athena' }))).toBeNull();
  });

  it('names the preset constant', () => {
    expect(smzPresetIdentifier('athena')).toBe('smzAthenaPreset');
    expect(smzPresetIdentifier('legacyPrime')).toBe('smzLegacyPrimePreset');
  });

  it('takes the file name of a path', () => {
    expect(smzFileBaseName('src/app/app.theme.ts')).toBe('app.theme.ts');
    expect(smzFileBaseName('src\\app\\tema.ts')).toBe('tema.ts');
    expect(smzFileBaseName('tema.ts')).toBe('tema.ts');
  });

  it('formats local date and time, and nothing for an invalid date', () => {
    const date = new Date(2026, 10, 26, 18, 42);

    expect(smzFormatClock(date)).toBe('18:42');
    expect(smzFormatDateTime(date)).toBe('26/11/2026 às 18:42');
    expect(smzFormatDateTime('not a date')).toBe('');
    expect(smzFormatClock(null)).toBe('');
  });
});
