import { SmzTokenGroup } from '../token.models';
import { alpha, color, number } from './helpers';

/** Tokens de `ui-block-ui`: a máscara que cobre o elemento bloqueado. */
export const BLOCK_UI_TOKENS = {
  mask: {
    background: color(alpha('{color.fg.default}', 30), 'Fundo da máscara de bloqueio.'),
    color: color('{color.surface.1}', 'Texto e ícone do conteúdo sobre a máscara de bloqueio.'),
    zIndex: number('1000', 'Ordem de empilhamento da máscara de bloqueio dentro do elemento bloqueado.'),
  },
} satisfies SmzTokenGroup;
