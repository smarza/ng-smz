import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration } from './helpers';

/** Tokens de `ui-splitter`. */
export const SPLITTER_TOKENS = {
  radius: dimension('{radius.control}', 'Raio do divisor redimensionável.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte do divisor redimensionável.'),
  background: color('{color.surface.1}', 'Fundo dos painéis do divisor redimensionável.'),
  color: color('{color.fg.default}', 'Texto do divisor redimensionável.'),
  borderColor: color('{color.line.default}', 'Borda do divisor redimensionável.'),
  gutter: {
    size: dimension('0.25rem', 'Espessura da barra de arrasto entre os painéis do divisor.'),
    background: color('{color.line.default}', 'Cor da barra de arrasto do divisor.'),
    duration: duration('{duration.default}', 'Duração da transição de cor da barra de arrasto do divisor.'),
    hover: {
      background: color('{color.primary.default}', 'Cor da barra de arrasto do divisor sob o ponteiro.'),
    },
    focus: {
      background: color('{color.primary.default}', 'Cor da barra de arrasto do divisor em foco.'),
    },
  },
} satisfies SmzTokenGroup;
