import { SmzTokenGroup } from '../token.models';
import { fontWeight } from './helpers';

/**
 * Tokens do módulo `smz-comments` do `@ngx-smz/core`. A árvore de comentários é o `ui-tree` do kit (tokens `tree.*`)
 * e o estado vazio é o `smz-icon-message` (tokens `messages.block.*`); aqui fica só o que o comentário acrescenta.
 */
export const COMMENTS_TOKENS = {
  author: {
    fontWeight: fontWeight('700', 'Peso da fonte do nome de quem escreveu o comentário.'),
  },
} satisfies SmzTokenGroup;
