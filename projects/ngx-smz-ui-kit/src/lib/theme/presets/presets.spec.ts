import { describe, expect, it } from 'vitest';
import { SMZ_TOKENS } from '../catalog/catalog';
import { SMZ_CONTRAST_AA, smzContrastRatio, smzParseColor } from '../engine/color';
import { SMZ_THEME_MODES, SmzTheme } from '../engine/theme.models';
import { smzLiteralTokenValue, smzThemeToCss } from '../engine/to-css';
import { SMZ_THEME_PRESETS } from './index';

/** Pares de texto e fundo declarados no catálogo que ficam abaixo de AA em um tema. */
function contrastFailures(theme: SmzTheme): string[] {
  const failures: string[] = [];
  for (const item of SMZ_TOKENS.filter((candidate) => candidate.$contrast != null)) {
    for (const mode of SMZ_THEME_MODES) {
      const text = smzParseColor(smzLiteralTokenValue(theme, item.path, mode));
      const background = smzParseColor(smzLiteralTokenValue(theme, item.$contrast ?? '', mode));
      expect(text, `${theme.name}: ${item.path}`).not.toBeNull();
      expect(background, `${theme.name}: ${item.$contrast}`).not.toBeNull();
      if (text != null && background != null && smzContrastRatio(text, background) < SMZ_CONTRAST_AA) {
        failures.push(`${item.path} sobre ${item.$contrast} (${mode}): ${smzContrastRatio(text, background).toFixed(2)}`);
      }
    }
  }

  return failures;
}

/** Verde de sucesso com texto branco: herdado do preset padrão por todos os presets (decisão pendente, ng-smz#99). */
const SUCCESS = [
  'color.success.contrast sobre color.success.default (light): 3.30',
  'color.success.contrast sobre color.success.default (dark): 3.30',
];

/**
 * Pares abaixo de AA em cada preset. A lista só pode diminuir.
 * `legacyPrime` reproduz o azul do tema Lara do PrimeNG, que já não passava em AA com texto branco.
 */
const KNOWN_FAILURES: Record<string, string[]> = {
  default: SUCCESS,
  athena: SUCCESS,
  hephaestus: SUCCESS,
  legacyPrime: ['color.primary.contrast sobre color.primary.default (light): 3.68', ...SUCCESS],
};

describe('presets do arquivo de tema', () => {
  it('tem os quatro presets previstos', () => {
    expect(Object.keys(SMZ_THEME_PRESETS)).toEqual(['default', 'legacyPrime', 'athena', 'hephaestus']);
  });

  for (const [name, theme] of Object.entries(SMZ_THEME_PRESETS)) {
    it(`${name}: contraste AA nos pares declarados, em claro e escuro, fora as exceções conhecidas`, () => {
      expect(contrastFailures(theme)).toEqual(KNOWN_FAILURES[name]);
    });
  }

  it('o preset padrão não emite CSS e os outros emitem só o que mudam', () => {
    expect(smzThemeToCss(SMZ_THEME_PRESETS['default'])).toBe('');
    expect(smzThemeToCss(SMZ_THEME_PRESETS['athena'])).toContain('--smz-color-primary: 151 12 16');
    expect(smzThemeToCss(SMZ_THEME_PRESETS['legacyPrime'])).toContain('--smz-radius-control: 6px');
  });
});
