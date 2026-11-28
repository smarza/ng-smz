import '@angular/compiler';
import { smzAthenaPreset } from '@ngx-smz/ui-kit';
import { describe, expect, it } from 'vitest';
import { smzImportTheme } from './theme-editor-import';

const codes = (input: unknown): string[] => smzImportTheme(input).issues.map((issue) => `${issue.severity}:${issue.code}`);

describe('theme editor import', () => {
  it('reads the smz-theme apply format', () => {
    const result = smzImportTheme({ name: 'app', overrides: { 'radius.control': '0.25rem', 'color.surface.0': { dark: '#17212f' }, 'text.leading': 1.4 } });
    expect(result).toMatchObject({ format: 'apply', name: 'app', imported: 3, blocked: false, issues: [] });
    expect(result.draft.overrides).toEqual({
      'radius.control': { light: '0.25rem', dark: '0.25rem' },
      'color.surface.0': { dark: '#17212f' },
      'text.leading': { light: '1.4', dark: '1.4' },
    });
  });

  it('reads a flattened theme (preset) as the apply format', () => {
    const result = smzImportTheme(smzAthenaPreset);
    expect(result.blocked).toBe(false);
    expect(result.draft.overrides['color.primary.default']).toEqual({ light: '#970c10', dark: '#e56f74' });
    expect(result.draft.scale).toBe(1);
  });

  it('reads the object of defineSmzTheme, with per-mode branches', () => {
    const result = smzImportTheme({
      semantic: { radius: { control: '0' }, dark: { color: { surface: { 0: '#000' } } } },
      components: { button: { radius: '{radius.card}' } },
      base: { scale: 0.9 },
      density: 'comfortable',
    });
    expect(result.format).toBe('definition');
    expect(result.issues).toEqual([]);
    expect(result.draft).toEqual({
      overrides: { 'radius.control': { light: '0', dark: '0' }, 'color.surface.0': { dark: '#000' }, 'button.radius': { light: '{radius.card}', dark: '{radius.card}' } },
      density: 'comfortable',
      scale: 0.9,
    });
  });

  it('reads the TypeScript source of a theme file without running it', () => {
    const source = [
      'import { defineSmzTheme, smzAthenaPreset } from \'@ngx-smz/ui-kit\';',
      '// defineSmzTheme({ semantic: { radius: { control: \'9px\' } } }) in a comment is not the call',
      'export const appTheme = defineSmzTheme({',
      '  name: "app", // trailing comment',
      '  extends: smzAthenaPreset,',
      '  semantic: { radius: { control: \'0.25rem\', }, },',
      '});',
    ].join('\n');
    const result = smzImportTheme(source);
    expect(result.format).toBe('definition');
    expect(result.blocked).toBe(false);
    expect(result.draft.overrides).toEqual({ 'radius.control': { light: '0.25rem', dark: '0.25rem' } });
    expect(result.issues.map((issue) => `${issue.severity}:${issue.code}`)).toEqual(['warning:unsupported']);
  });

  it('discards unknown tokens with a warning and imports the rest', () => {
    const result = smzImportTheme({ overrides: { 'nope.nope': '1px', 'radius.control': '0' } });
    expect(result.blocked).toBe(false);
    expect(result.imported).toBe(1);
    expect(result.issues).toMatchObject([{ code: 'unknown-token', severity: 'warning', path: 'nope.nope' }]);
  });

  it('refuses a reference to a token that does not exist', () => {
    const result = smzImportTheme({ overrides: { 'color.primary.default': '{blue.9999}', 'radius.control': '0' } });
    expect(result.blocked).toBe(true);
    expect(result.draft.overrides).toEqual({});
    expect(result.imported).toBe(0);
    expect(result.issues).toMatchObject([{ code: 'unknown-reference', severity: 'error', path: 'color.primary.default' }]);
  });

  it('reports wrong types and shapes as structured issues, never throwing', () => {
    expect(codes('{ "overrides": ')).toEqual(['error:invalid-json']);
    expect(codes('')).toEqual(['error:invalid-shape']);
    expect(codes('just text')).toEqual(['error:invalid-shape']);
    expect(codes(42)).toEqual(['error:invalid-shape']);
    expect(codes(null)).toEqual(['error:invalid-shape']);
    expect(codes([1, 2])).toEqual(['error:invalid-shape']);
    expect(codes({ anything: 1 })).toEqual(['error:invalid-shape']);
    expect(codes({ overrides: { 'radius.control': true } })).toEqual(['error:invalid-value-type']);
    expect(codes({ overrides: { 'radius.control': ['1px'] } })).toEqual(['error:invalid-value-type']);
    expect(codes({ overrides: { 'radius.control': { sepia: '1px' } } })).toEqual(['error:unknown-mode']);
    expect(codes({ overrides: { 'duration.default': 'fast' } })).toEqual(['error:invalid-value']);
    expect(codes({ overrides: {}, density: 'huge' })).toEqual(['error:invalid-value']);
    expect(codes({ semantic: 'x' })).toEqual(['error:invalid-shape']);
    expect(codes({ semantic: { button: { radius: '0' } } })).toEqual(['warning:wrong-layer']);
    expect(codes('export const t = defineSmzTheme({ ...base, semantic: {} });')).toEqual(['error:unsupported']);
    expect(codes({ radius: { control: { $value: { nested: true } } } })).toEqual(['error:invalid-value-type']);
  });

  it('honours a forced format', () => {
    expect(smzImportTheme({ semantic: {} }, 'apply').issues.map((issue) => issue.code)).toEqual(['invalid-shape']);
  });
});
