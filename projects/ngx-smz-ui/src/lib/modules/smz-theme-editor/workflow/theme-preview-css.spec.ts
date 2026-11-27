import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { SMZ_DEFAULT_THEME, defineSmzTheme, smzAthenaPreset, smzThemeCssBlocks } from '@ngx-smz/ui-kit';
import { smzThemePreviewCss } from './theme-preview-css';

const value = (css: string, name: string): string | undefined => new RegExp(`\\n {2}${name}: ([^;]+);`).exec(css)?.[1];

describe('smzThemePreviewCss', () => {
  it('declares the variables of the theme on the selector, in one block', () => {
    const css = smzThemePreviewCss(SMZ_DEFAULT_THEME, 'light', '[data-preview="default-light"]');

    expect(css.startsWith('[data-preview="default-light"] {\n')).toBe(true);
    expect(css.match(/\{/g)).toHaveLength(1);
    expect(value(css, '--smz-radius-control')).toBe(smzThemeCssBlocks(SMZ_DEFAULT_THEME, { full: true }).light['--smz-radius-control']);
  });

  it('fixes the mode: the dark preview carries the dark values whatever the mode of the page', () => {
    const full = smzThemeCssBlocks(smzAthenaPreset, { full: true });
    const name = Object.keys(full.dark)[0];

    expect(value(smzThemePreviewCss(smzAthenaPreset, 'light', '.p'), name)).toBe(full.light[name]);
    expect(value(smzThemePreviewCss(smzAthenaPreset, 'dark', '.p'), name)).toBe(full.dark[name]);
  });

  it('declares a component variable only when the theme overrides it', () => {
    const theme = defineSmzTheme({ components: { button: { radius: '0' } } });

    expect(smzThemePreviewCss(theme, 'light', '.p')).toContain('--smz-button-radius: 0;');
    expect(smzThemePreviewCss(SMZ_DEFAULT_THEME, 'light', '.p')).not.toContain('--smz-button-radius');
  });
});
