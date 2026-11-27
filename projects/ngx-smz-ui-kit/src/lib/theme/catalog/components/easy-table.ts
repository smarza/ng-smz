import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight, shadow } from './helpers';

/**
 * Tokens de `smz-easy-table` (`@ngx-smz/core`, `standalones/easy-table`). Lidos por utilitários nos templates e nas
 * classes padrão do `SmzEasyTableBuilder`.
 *
 * O desenho de hoje é só claro (paleta branca, cinza e índigo fixa do Tailwind, igual nos dois modos): os padrões de
 * cor são os literais atuais, para o modo escuro não mudar pela metade.
 */
export const EASY_TABLE_TOKENS = {
  radius: dimension('{radius.control}', 'Raio do contêiner da easy table.'),
  shadow: shadow('0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)', 'Sombra do contêiner da easy table.'),
  title: {
    fontSize: dimension('1.25rem', 'Tamanho de fonte do título da easy table.'),
  },
  header: {
    background: color('#f9fafb', 'Fundo do cabeçalho da easy table.'),
    borderColor: color('#e5e7eb', 'Divisor abaixo do cabeçalho da easy table.'),
  },
  row: {
    borderColor: color('#f3f4f6', 'Divisor entre as linhas da easy table.'),
    odd: {
      background: color('#ffffff', 'Fundo da linha ímpar (primeira, terceira…) e da linha de tabela vazia da easy table.'),
    },
    even: {
      background: color('#f9fafb', 'Fundo da linha par (segunda, quarta…) da easy table.'),
    },
  },
  paginator: {
    radius: dimension('0.375rem', 'Raio do grupo de botões do paginador da easy table.'),
    shadow: shadow('0 1px 2px 0 rgb(0 0 0 / 0.05)', 'Sombra do grupo de botões do paginador da easy table.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do paginador da easy table.'),
    fontWeight: fontWeight('500', 'Peso da fonte dos números e dos botões do paginador da easy table.'),
    background: color('#ffffff', 'Fundo da faixa do paginador da easy table.'),
    color: color('#374151', 'Texto do resumo e das reticências do paginador da easy table.'),
    borderColor: color('#e5e7eb', 'Divisor acima do paginador da easy table.'),
    button: {
      background: color('#ffffff', 'Fundo dos botões do paginador da easy table.'),
      color: color('#6b7280', 'Texto e ícone dos botões de página e de navegação do paginador da easy table.'),
      borderColor: color('#d1d5db', 'Borda dos botões do paginador da easy table.'),
      hover: {
        background: color('#f9fafb', 'Fundo do botão do paginador da easy table sob o ponteiro.'),
      },
    },
    page: {
      current: {
        background: color('#eef2ff', 'Fundo do botão da página atual no paginador da easy table.'),
        color: color('#4f46e5', 'Texto do botão da página atual no paginador da easy table.'),
        borderColor: color('#6366f1', 'Borda do botão da página atual no paginador da easy table.'),
      },
    },
  },
} satisfies SmzTokenGroup;
