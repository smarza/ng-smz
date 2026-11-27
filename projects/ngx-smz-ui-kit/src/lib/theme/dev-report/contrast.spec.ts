import { describe, expect, it } from 'vitest';
import { SMZ_DEFAULT_THEME, defineSmzTheme } from '../engine/define';
import { smzAthenaPreset, smzLegacyPrimePreset } from '../presets/index';
import { smzContrastMessages, smzThemeContrastFailures, smzThemeContrastRegressions } from './contrast';

describe('aviso de contraste do tema', () => {
  it('não aponta no preset padrão o que ele mesmo traz', () => {
    expect(smzThemeContrastFailures(SMZ_DEFAULT_THEME).length).toBeGreaterThan(0);
    expect(smzThemeContrastRegressions(SMZ_DEFAULT_THEME)).toEqual([]);
  });

  it('não aponta nada em um preset que passa em AA', () => {
    expect(smzThemeContrastRegressions(smzAthenaPreset)).toEqual([]);
  });

  it('aponta o par que o tema deixou abaixo de AA, no modo em que isso acontece', () => {
    const regressions = smzThemeContrastRegressions(smzLegacyPrimePreset);
    expect(regressions).toHaveLength(1);
    expect(regressions[0]).toMatchObject({ token: 'color.primary.contrast', background: 'color.primary.default', mode: 'light' });
    expect(smzContrastMessages(regressions)[0]).toContain('3.68:1');
  });

  it('aponta texto claro sobre fundo claro definido pelo app', () => {
    const theme = defineSmzTheme({ semantic: { light: { color: { fg: { default: '#cccccc' } } } } });
    const tokens = smzThemeContrastRegressions(theme).map((failure) => `${failure.token}:${failure.mode}`);
    expect(tokens).toContain('color.fg.default:light');
    expect(tokens).not.toContain('color.fg.default:dark');
  });
});
