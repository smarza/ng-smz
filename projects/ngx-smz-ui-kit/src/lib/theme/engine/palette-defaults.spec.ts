import { describe, expect, it } from 'vitest';
import { SMZ_DEFAULT_THEME } from './define';
import { smzLiteralTokenValue } from './to-css';

/**
 * `SmzThemeService.setPrimaryPalette` completa a paleta com estes valores do catálogo. Eram literais no serviço
 * (`#2563eb`, `#ffffff`, `#0f172a`); o teste trava os mesmos valores.
 */
describe('padrões do catálogo usados por setPrimaryPalette', () => {
  it('cor primária padrão do modo claro', () => {
    expect(smzLiteralTokenValue(SMZ_DEFAULT_THEME, 'color.primary.default', 'light')).toBe('#2563eb');
  });

  it('texto sobre a cor primária por modo', () => {
    expect(smzLiteralTokenValue(SMZ_DEFAULT_THEME, 'color.primary.contrast', 'light')).toBe('#ffffff');
    expect(smzLiteralTokenValue(SMZ_DEFAULT_THEME, 'color.primary.contrast', 'dark')).toBe('#0f172a');
  });
});
