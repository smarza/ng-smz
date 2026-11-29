import { SmzTokenGroup } from '../token.models';
import { color, dimension } from './helpers';

/** Tokens de `ui-divider`. */
export const DIVIDER_TOKENS = {
  background: color('{color.line.default}', 'Cor da linha do divisor.'),
  size: dimension('1px', 'Espessura da linha do divisor.'),
  horizontal: {
    margin: dimension('1rem', 'Margem acima e abaixo do divisor horizontal.'),
  },
  vertical: {
    margin: dimension('0.75rem', 'Margem à esquerda e à direita do divisor vertical.'),
  },
} satisfies SmzTokenGroup;
