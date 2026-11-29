import '@angular/compiler';
import { smzLuminance, smzParseColor } from '@ngx-smz/ui-kit';
import { describe, expect, it } from 'vitest';
import {
  SMZ_THEME_EDITOR_PALETTE_STEPS,
  smzThemeEditorPalette,
  smzThemeEditorPaletteEdits,
  smzThemeEditorPaletteRoleOf,
  smzThemeEditorPaletteRoles,
  smzThemeEditorParseSeed,
  smzThemeEditorToHex,
} from './theme-editor-palette';

const luminance = (hex: string): number => smzLuminance(smzParseColor(hex) ?? { r: 0, g: 0, b: 0, a: 1 });

describe('theme editor palette', () => {
  it('reads the seed with or without the hash sign', () => {
    expect(smzThemeEditorParseSeed('#2563EB')).toBe('#2563eb');
    expect(smzThemeEditorParseSeed('2563eb')).toBe('#2563eb');
    expect(smzThemeEditorParseSeed('#f00')).toBe('#ff0000');
    expect(smzThemeEditorParseSeed('rgb(37, 99, 235)')).toBe('#2563eb');
    expect(smzThemeEditorParseSeed('not a colour')).toBeNull();
    expect(smzThemeEditorParseSeed('')).toBeNull();
    expect(smzThemeEditorToHex({ r: 255, g: 0, b: 128, a: 0.5 })).toBe('#ff0080');
  });

  it('generates 11 tones, lightest first, with the seed in one of them', () => {
    const shades = smzThemeEditorPalette('#2563eb');
    expect(shades.map((shade) => shade.step)).toEqual([...SMZ_THEME_EDITOR_PALETTE_STEPS]);
    expect(shades.filter((shade) => shade.base)).toHaveLength(1);
    expect(shades.find((shade) => shade.base)?.color).toBe('#2563eb');
    for (const shade of shades) expect(shade.color).toMatch(/^#[0-9a-f]{6}$/);
    for (let index = 1; index < shades.length; index += 1) expect(luminance(shades[index].color)).toBeLessThan(luminance(shades[index - 1].color));
  });

  it('is deterministic and handles greys and extremes', () => {
    expect(smzThemeEditorPalette('#2563eb')).toEqual(smzThemeEditorPalette('2563EB'));
    expect(smzThemeEditorPalette('#808080')).toHaveLength(11);
    expect(smzThemeEditorPalette('#ffffff').find((shade) => shade.base)?.step).toBe('50');
    expect(smzThemeEditorPalette('#000000').find((shade) => shade.base)?.step).toBe('950');
    expect(smzThemeEditorPalette('nope')).toEqual([]);
  });

  it('suggests the states by mode', () => {
    const shades = smzThemeEditorPalette('#2563eb');
    const base = shades.findIndex((shade) => shade.base);
    const light = smzThemeEditorPaletteRoles(shades, 'light');
    const dark = smzThemeEditorPaletteRoles(shades, 'dark');
    expect(light.default).toBe(SMZ_THEME_EDITOR_PALETTE_STEPS[base]);
    expect(light.hover).toBe(SMZ_THEME_EDITOR_PALETTE_STEPS[base + 1]);
    expect(light.active).toBe(SMZ_THEME_EDITOR_PALETTE_STEPS[base + 2]);
    expect(dark.hover).toBe(SMZ_THEME_EDITOR_PALETTE_STEPS[base - 1]);
    expect(dark.active).toBe(SMZ_THEME_EDITOR_PALETTE_STEPS[base - 2]);
    expect(smzThemeEditorPaletteRoleOf(light, light.hover)).toBe('hover');
    expect(smzThemeEditorPaletteRoleOf(light, '50')).toBeNull();
    // At the dark end of the scale, light mode has no darker tone left.
    const black = smzThemeEditorPaletteRoles(smzThemeEditorPalette('#000000'), 'light');
    expect(black).toEqual({ default: '950', hover: '900', active: '800' });
  });

  it('builds the edits of the primary colour for one mode', () => {
    const shades = smzThemeEditorPalette('#2563eb');
    const roles = smzThemeEditorPaletteRoles(shades, 'light');
    const edits = smzThemeEditorPaletteEdits(shades, roles, 'light');
    expect(edits.map((edit) => edit.path)).toEqual(['color.primary.default', 'color.primary.hover', 'color.primary.active']);
    expect(edits[0]).toEqual({ path: 'color.primary.default', value: '#2563eb', scope: 'light' });
    const withFocus = smzThemeEditorPaletteEdits(shades, roles, 'dark', { focus: true });
    expect(withFocus[3]).toEqual({ path: 'color.focus', value: '#2563eb', scope: 'dark' });
    expect(smzThemeEditorPaletteEdits([], roles, 'light')).toEqual([]);
  });
});
