import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, duration, fontWeight } from './helpers';

/** Tokens de `ui-tree-table` e das suas peças (`smzTtRow`, toggler, caixas de marcação, cabeçalho ordenável). */
export const TREE_TABLE_TOKENS = {
  radius: dimension('{radius.control}', 'Raio da tabela em árvore.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte da tabela em árvore.'),
  background: color('{color.surface.1}', 'Fundo da tabela em árvore.'),
  color: color('{color.fg.default}', 'Texto da tabela em árvore.'),
  borderColor: color('{color.line.default}', 'Borda da tabela em árvore.'),
  caption: {
    paddingX: dimension('1rem', 'Padding horizontal do título (caption) da tabela em árvore.'),
    paddingY: dimension('0.75rem', 'Padding vertical do título (caption) da tabela em árvore.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do título (caption) da tabela em árvore.'),
  },
  header: {
    paddingX: dimension('1rem', 'Padding horizontal da célula de cabeçalho da tabela em árvore.'),
    paddingY: dimension('0.75rem', 'Padding vertical da célula de cabeçalho da tabela em árvore.'),
    fontWeight: fontWeight('600', 'Peso da fonte do cabeçalho da tabela em árvore.'),
    background: color('{color.surface.1}', 'Fundo do cabeçalho da tabela em árvore.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do cabeçalho da tabela em árvore.'),
    sorted: {
      color: color('{color.primary.default}', 'Texto do cabeçalho da coluna ordenada da tabela em árvore.'),
    },
  },
  sortIcon: {
    color: color('{color.fg.muted}', 'Setas do ícone de ordenação da tabela em árvore.'),
    active: {
      stroke: color('{color.primary.default}', 'Seta do sentido de ordenação em uso na tabela em árvore.'),
    },
  },
  cell: {
    paddingX: dimension('1rem', 'Padding horizontal da célula da tabela em árvore.'),
    paddingY: dimension('0.75rem', 'Padding vertical da célula da tabela em árvore.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo de cada linha da tabela em árvore.'),
  },
  row: {
    duration: duration('{duration.default}', 'Duração da transição de cor da linha da tabela em árvore.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo da linha da tabela em árvore sob o ponteiro.'),
    },
    selected: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo da linha selecionada da tabela em árvore.'),
    },
  },
  toggler: {
    radius: dimension('{radius.pill}', 'Raio do botão de expandir da tabela em árvore.'),
    color: color('{color.fg.muted}', 'Seta do botão de expandir da tabela em árvore.'),
    duration: duration('{duration.default}', 'Duração da transição de cor e do giro da seta do botão de expandir da tabela em árvore.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de expandir da tabela em árvore sob o ponteiro.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do botão de expandir da tabela em árvore.'),
    },
  },
  checkbox: {
    radius: dimension('0.25rem', 'Raio da caixa de marcação da tabela em árvore.'),
    duration: duration('{duration.default}', 'Duração da transição de cor da caixa de marcação da tabela em árvore.'),
    background: color('{color.surface.1}', 'Fundo da caixa de marcação desmarcada da tabela em árvore.'),
    borderColor: color('{color.line.strong}', 'Borda da caixa de marcação desmarcada da tabela em árvore.'),
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco da caixa de marcação da tabela em árvore.'),
    },
    checked: {
      background: color('{color.primary.default}', 'Fundo da caixa de marcação marcada ou parcial da tabela em árvore.'),
      color: color('{color.primary.contrast}', 'Ícone da caixa de marcação marcada ou parcial da tabela em árvore.'),
      borderColor: color('{color.primary.default}', 'Borda da caixa de marcação marcada ou parcial da tabela em árvore.'),
    },
  },
  empty: {
    color: color('{color.fg.muted}', 'Texto da mensagem de tabela em árvore vazia.'),
  },
  loading: {
    background: color(alpha('{color.surface.1}', 60), 'Véu sobre a tabela em árvore em carregamento.'),
    color: color('{color.primary.default}', 'Indicador de carregamento da tabela em árvore.'),
  },
  paginator: {
    borderColor: color('{color.line.default}', 'Divisor acima do paginador da tabela em árvore.'),
  },
  summary: {
    paddingX: dimension('1rem', 'Padding horizontal do resumo da tabela em árvore.'),
    paddingY: dimension('0.75rem', 'Padding vertical do resumo da tabela em árvore.'),
    borderColor: color('{color.line.default}', 'Divisor acima do resumo da tabela em árvore.'),
  },
} satisfies SmzTokenGroup;
