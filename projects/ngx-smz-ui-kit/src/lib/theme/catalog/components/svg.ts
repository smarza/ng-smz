import { SmzTokenGroup } from '../token.models';
import { color, dimension } from './helpers';

/**
 * Tokens do módulo `smz-svg` do `@ngx-smz/core`. O desenho, os pinos e as suas cores são dado do app
 * (`SmzSvgBuilder`); o módulo só tem de seu o ícone da dica que aparece sob o ponteiro (o painel é o `popover`).
 */
export const SVG_TOKENS = {
  tooltip: {
    icon: {
      color: color('#bfdbfe', 'Cor do ícone da dica de um elemento do desenho.'),
      fontSize: dimension('1.5rem', 'Tamanho do ícone da dica de um elemento do desenho.'),
      lineHeight: dimension('2rem', 'Altura de linha do ícone da dica de um elemento do desenho.'),
    },
  },
} satisfies SmzTokenGroup;
