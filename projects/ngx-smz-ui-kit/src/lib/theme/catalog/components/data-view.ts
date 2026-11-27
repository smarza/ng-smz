import { SmzTokenGroup } from '../token.models';
import { color, dimension } from './helpers';

/** Tokens de `ui-data-view`. Os itens são desenhados pelos templates do consumidor e o paginador usa os tokens de `ui-paginator`. */
export const DATA_VIEW_TOKENS = {
  color: color('{color.fg.default}', 'Texto do data-view.'),
  header: {
    margin: dimension('0.75rem', 'Espaço abaixo do cabeçalho do data-view.'),
  },
  footer: {
    margin: dimension('0.75rem', 'Espaço acima do rodapé do data-view.'),
  },
} satisfies SmzTokenGroup;
