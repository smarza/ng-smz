import { SmzTokenGroup } from '../token.models';
import { dimension } from './helpers';

/**
 * Tokens do `smz-data-info` do `@ngx-smz/core`: o aviso centralizado de lista vazia, avulso ou dentro do
 * `smz-ui-table` (estado vazio com `emptyFeedback`) e da árvore.
 */
export const DATA_INFO_TOKENS = {
  image: {
    maxWidth: dimension('250px', 'Largura máxima da imagem do aviso de lista vazia.'),
  },
  title: {
    fontSize: dimension('{layout.heading.h3.fontSize}', 'Tamanho de fonte do título (mensagem) do aviso de lista vazia. Padrão: o do título h3 da casca.'),
  },
} satisfies SmzTokenGroup;
