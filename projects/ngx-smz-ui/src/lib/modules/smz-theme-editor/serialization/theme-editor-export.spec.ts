import '@angular/compiler';
import { SMZ_DEFAULT_THEME, defineSmzTheme } from '@ngx-smz/ui-kit';
import { describe, expect, it } from 'vitest';
import { SmzThemeEditorDraft } from '../theme-editor.models';
import { smzExportThemeApplyObject, smzExportThemeCss, smzExportThemeDtcgObject, smzExportThemeJson, smzExportThemeTs } from './theme-editor-export';
import { smzImportTheme } from './theme-editor-import';

const DRAFT: SmzThemeEditorDraft = {
  overrides: {
    'radius.control': { light: '0.25rem', dark: '0.25rem' },
    'color.surface.0': { dark: '#17212f' },
    'color.primary.default': { light: '{blue.700}', dark: '{blue.300}' },
    'button.radius': { light: '{radius.card}', dark: '{radius.card}' },
  },
  density: 'compact',
  scale: 1.1,
};

describe('theme editor export', () => {
  it('writes a theme file in TypeScript with only what changed', () => {
    expect(smzExportThemeTs({ overrides: { 'radius.control': { light: '0.25rem', dark: '0.25rem' }, 'color.surface.0': { dark: '#17212f' } } }, { name: 'app' })).toBe([
      'import { defineSmzTheme } from \'@ngx-smz/ui-kit\';',
      '',
      'export const appTheme = defineSmzTheme({',
      '  name: \'app\',',
      '  semantic: {',
      '    radius: {',
      '      control: \'0.25rem\',',
      '    },',
      '    dark: {',
      '      color: {',
      '        surface: {',
      '          0: \'#17212f\',',
      '        },',
      '      },',
      '    },',
      '  },',
      '});',
      '',
    ].join('\n'));
  });

  it('writes the extended preset and the export name', () => {
    const source = smzExportThemeTs({ overrides: {}, density: 'compact' }, { name: 'app', exportName: 'demosTheme', extends: 'smzAthenaPreset' });
    expect(source).toContain('import { defineSmzTheme, smzAthenaPreset } from \'@ngx-smz/ui-kit\';');
    expect(source).toContain('export const demosTheme = defineSmzTheme({\n  name: \'app\',\n  extends: smzAthenaPreset,\n  density: \'compact\',\n});');
  });

  it('writes a TypeScript file that the importer reads back to the same draft', () => {
    const result = smzImportTheme(smzExportThemeTs(DRAFT, { name: 'app' }));
    expect(result.issues).toEqual([]);
    expect(result.format).toBe('definition');
    expect(result.draft).toEqual(DRAFT);
    expect(result.name).toBe('app');
  });

  it('writes the smz-theme apply format', () => {
    expect(smzExportThemeApplyObject(DRAFT, 'app')).toEqual({
      name: 'app',
      overrides: {
        'button.radius': '{radius.card}',
        'color.primary.default': { light: '{blue.700}', dark: '{blue.300}' },
        'color.surface.0': { dark: '#17212f' },
        'radius.control': '0.25rem',
      },
      density: 'compact',
      base: { scale: 1.1 },
    });
    const result = smzImportTheme(smzExportThemeJson(DRAFT));
    expect(result.format).toBe('apply');
    expect(result.draft).toEqual(DRAFT);
  });

  it('writes DTCG groups with type, value and per-mode extension', () => {
    const dtcg = smzExportThemeDtcgObject(DRAFT, 'app') as Record<string, never>;
    expect(dtcg['radius']['control']).toEqual({ $type: 'dimension', $value: '0.25rem' });
    expect(dtcg['color']['surface']['0']).toEqual({ $type: 'color', $value: '#17212f', $extensions: { 'smz.modes': { dark: '#17212f' } } });
    expect(dtcg['color']['primary']['default']).toEqual({ $type: 'color', $value: '{blue.700}', $extensions: { 'smz.modes': { light: '{blue.700}', dark: '{blue.300}' } } });
    expect(dtcg['$extensions']).toEqual({ 'smz.theme': { name: 'app', density: 'compact', scale: 1.1 } });
    const result = smzImportTheme(dtcg);
    expect(result.format).toBe('dtcg');
    expect(result.draft).toEqual(DRAFT);
  });

  it('writes the CSS variables of the base theme with the draft on top', () => {
    const base = defineSmzTheme({ name: 'app', semantic: { radius: { card: '0' } } });
    const css = smzExportThemeCss(base, { overrides: { 'radius.control': { light: '2px', dark: '2px' } } });
    expect(css).toContain('Tema "app"');
    expect(css).toContain('--smz-radius-control: 2px;');
    expect(css).toContain('--smz-radius-card: 0;');
    expect(smzExportThemeCss(SMZ_DEFAULT_THEME, { overrides: {} })).not.toContain('--smz-');
  });
});
