import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { smzApplyDraftToThemeSource } from './theme-editor-source';

const SOURCE = [
  'import { defineSmzTheme } from \'@ngx-smz/ui-kit\';',
  '',
  '/** App theme. */',
  'export const appTheme = defineSmzTheme({',
  '  name: \'app\',',
  '  semantic: {',
  '    radius: { control: \'0.5rem\' },',
  '    dark: { color: { surface: { 0: \'#000\' } } },',
  '  },',
  '});',
  '',
  'export const other = 1;',
  '',
].join('\n');

describe('theme editor: apply a draft to a theme file', () => {
  it('rewrites only the object of defineSmzTheme', () => {
    const result = smzApplyDraftToThemeSource(SOURCE, {
      overrides: {
        'radius.control': { light: '0.25rem', dark: '0.25rem' },
        'color.surface.0': { light: '#fff', dark: '#111' },
        'button.radius': { dark: '0' },
      },
      density: 'compact',
      scale: 1.1,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.applied).toEqual(['button.radius', 'color.surface.0', 'radius.control']);
    expect(result.source).toBe([
      'import { defineSmzTheme } from \'@ngx-smz/ui-kit\';',
      '',
      '/** App theme. */',
      'export const appTheme = defineSmzTheme({',
      '  name: \'app\',',
      '  semantic: {',
      '    radius: {',
      '      control: \'0.25rem\',',
      '    },',
      '    dark: {',
      '      color: {',
      '        surface: {',
      '          0: \'#111\',',
      '        },',
      '      },',
      '    },',
      '    light: {',
      '      color: {',
      '        surface: {',
      '          0: \'#fff\',',
      '        },',
      '      },',
      '    },',
      '  },',
      '  components: {',
      '    dark: {',
      '      button: {',
      '        radius: \'0\',',
      '      },',
      '    },',
      '  },',
      '  base: {',
      '    scale: 1.1,',
      '  },',
      '  density: \'compact\',',
      '});',
      '',
      'export const other = 1;',
      '',
    ].join('\n'));
  });

  it('moves a per-mode value to the layer root when both modes become equal', () => {
    const result = smzApplyDraftToThemeSource(SOURCE, { overrides: { 'color.surface.0': { light: '#123', dark: '#123' } } });
    expect(result.ok && result.source).toContain('    color: {\n      surface: {\n        0: \'#123\',\n      },\n    },');
    expect(result.ok && result.source).not.toContain('dark:');
  });

  it('keeps identifiers and refuses to write under one', () => {
    const source = 'export const t = defineSmzTheme({ extends: preset, components: shared });';
    const kept = smzApplyDraftToThemeSource(source, { overrides: { 'radius.control': { light: '0', dark: '0' } } });
    expect(kept.ok && kept.source).toBe('export const t = defineSmzTheme({\n  extends: preset,\n  semantic: {\n    radius: {\n      control: \'0\',\n    },\n  },\n  components: shared,\n});');
    const refused = smzApplyDraftToThemeSource(source, { overrides: { 'button.radius': { light: '0', dark: '0' } } });
    expect(refused).toMatchObject({ ok: false, issues: [{ code: 'unsupported', path: 'button.radius' }] });
  });

  it('refuses a file without a single readable defineSmzTheme call', () => {
    expect(smzApplyDraftToThemeSource('export const x = 1;', { overrides: {} })).toMatchObject({ ok: false, issues: [{ code: 'unsupported' }] });
    expect(smzApplyDraftToThemeSource('defineSmzTheme({}); defineSmzTheme({});', { overrides: {} })).toMatchObject({ ok: false });
    expect(smzApplyDraftToThemeSource('defineSmzTheme({ ...base });', { overrides: {} })).toMatchObject({ ok: false, issues: [{ code: 'unsupported' }] });
    expect(smzApplyDraftToThemeSource('defineSmzTheme({ list: [1] });', { overrides: {} })).toMatchObject({ ok: false });
  });
});
