import { SmzTokenGroup } from '../token.models';
import { color, dimension, number } from './helpers';

/** Tokens de `ui-color-picker` (a amostra que abre o seletor nativo do navegador). */
export const COLOR_PICKER_TOKENS = {
  width: dimension('3rem', 'Largura da amostra do seletor de cor.'),
  height: dimension('{control.height.md}', 'Altura da amostra do seletor de cor.'),
  padding: dimension('0.25rem', 'Padding entre a borda e a cor da amostra do seletor de cor.'),
  radius: dimension('{radius.control}', 'Raio da amostra do seletor de cor.'),
  background: color('{color.surface.1}', 'Fundo da amostra do seletor de cor, em volta da cor.'),
  borderColor: color('{color.line.strong}', 'Borda da amostra do seletor de cor.'),
  focus: {
    ringColor: color('{color.focus}', 'Cor do anel de foco do seletor de cor.'),
  },
  disabled: {
    opacity: number('{opacity.disabled}', 'Opacidade do seletor de cor desabilitado.'),
  },
} satisfies SmzTokenGroup;
