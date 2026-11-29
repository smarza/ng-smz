import '@angular/compiler';
import { SMZ_DEFAULT_THEME, SMZ_TOKENS } from '@ngx-smz/ui-kit';
import { describe, expect, it } from 'vitest';
import { smzDraftToTheme } from '../serialization/theme-editor-draft';
import {
  smzThemeEditorColorContrast,
  smzThemeEditorContrastFailures,
  smzThemeEditorContrastLabel,
  smzThemeEditorContrastLevel,
  smzThemeEditorContrastPairs,
  smzThemeEditorContrastRatio,
  smzThemeEditorFormatRatio,
  smzThemeEditorSortContrastPairs,
} from './theme-editor-contrast';

describe('theme editor contrast', () => {
  it('computes the WCAG ratio of two literal colours', () => {
    expect(smzThemeEditorColorContrast('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(smzThemeEditorColorContrast('#ffffff', '#ffffff')).toBeCloseTo(1, 5);
    expect(smzThemeEditorColorContrast('color-mix(in srgb, red 10%, transparent)', '#ffffff')).toBeNull();
  });

  it('classifies a ratio against AA for normal and large text', () => {
    expect(smzThemeEditorContrastLevel(4.5)).toBe('pass');
    expect(smzThemeEditorContrastLevel(4.49)).toBe('large');
    expect(smzThemeEditorContrastLevel(2.99)).toBe('fail');
    expect(smzThemeEditorContrastLevel(null)).toBe('unknown');
  });

  it('lists one pair per catalog token with $contrast', () => {
    const pairs = smzThemeEditorContrastPairs(SMZ_DEFAULT_THEME);
    const declared = SMZ_TOKENS.filter((item) => item.$contrast != null);
    expect(pairs.length).toBe(declared.length);
    expect(pairs.length).toBeGreaterThan(0);
    const primary = pairs.find((pair) => pair.text === 'color.primary.contrast');
    expect(primary?.background).toBe('color.primary.default');
    expect(primary?.ratios.light).toBeGreaterThan(4.5);
  });

  it('follows the theme in each mode', () => {
    const { theme } = smzDraftToTheme(SMZ_DEFAULT_THEME, { overrides: { 'color.primary.contrast': { light: '{blue.500}' } } });
    const light = smzThemeEditorContrastRatio(theme, 'color.primary.contrast', 'color.primary.default', 'light');
    const dark = smzThemeEditorContrastRatio(theme, 'color.primary.contrast', 'color.primary.default', 'dark');
    expect(light).toBeLessThan(3);
    expect(dark).toBeGreaterThan(4.5);
    const pairs = smzThemeEditorContrastPairs(theme);
    expect(smzThemeEditorContrastFailures(pairs, 'light').some((pair) => pair.text === 'color.primary.contrast')).toBe(true);
    expect(smzThemeEditorContrastFailures(pairs, 'dark').some((pair) => pair.text === 'color.primary.contrast')).toBe(false);
  });

  it('sorts from the lowest ratio, unknown last', () => {
    const sorted = smzThemeEditorSortContrastPairs([
      { text: 'a', background: 'x', ratios: { light: 7, dark: 1 } },
      { text: 'b', background: 'x', ratios: { light: null, dark: 1 } },
      { text: 'c', background: 'x', ratios: { light: 2, dark: 1 } },
    ], 'light');
    expect(sorted.map((pair) => pair.text)).toEqual(['c', 'a', 'b']);
  });

  it('formats in pt-BR', () => {
    expect(smzThemeEditorFormatRatio(4.523)).toBe('4,52:1');
    expect(smzThemeEditorContrastLabel(4.523)).toBe('4,52:1 AA');
    expect(smzThemeEditorContrastLabel(3.1)).toBe('3,10:1 só texto grande');
    expect(smzThemeEditorContrastLabel(2)).toBe('2,00:1 falha');
    expect(smzThemeEditorContrastLabel(null)).toBe('n/d');
  });
});
