import { SmzTokenGroup } from '../token.models';
import { color, dimension } from './helpers';

/**
 * Tokens de `smz-ui-tree-with-details` (`@ngx-smz/core`, módulo `smz-tree-with-details`): os dois painéis (árvore e
 * detalhes) e a mensagem padrão de nenhum item selecionado. A árvore em si usa os tokens de `ui-tree`.
 */
export const TREE_WITH_DETAILS_TOKENS = {
  panel: {
    radius: dimension('0.25rem', 'Raio do painel da árvore e do painel de detalhes.'),
    background: color('{color.surface.1}', 'Fundo do painel da árvore e do painel de detalhes.'),
    color: color('{color.fg.default}', 'Texto do painel da árvore e do painel de detalhes.'),
    borderColor: color('{color.fg.default}', 'Borda do painel da árvore e do painel de detalhes (hoje a cor do texto).'),
  },
  empty: {
    fontSize: dimension('{text.xl}', 'Tamanho de fonte da mensagem de nenhum item selecionado no painel de detalhes.'),
    icon: {
      fontSize: dimension('3rem', 'Tamanho do ícone da mensagem de nenhum item selecionado no painel de detalhes.'),
      color: color('#eab308', 'Cor do ícone da mensagem de nenhum item selecionado no painel de detalhes.'),
    },
  },
} satisfies SmzTokenGroup;
