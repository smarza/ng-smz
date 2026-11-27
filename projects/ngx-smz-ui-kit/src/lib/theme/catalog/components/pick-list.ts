import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, fontWeight, number } from './helpers';

/** Tokens de `ui-pick-list`. */
export const PICK_LIST_TOKENS = {
  gap: dimension('0.75rem', 'Espaço entre as listas e os botões de transferência do pick-list.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte do pick-list.'),
  color: color('{color.fg.default}', 'Texto do pick-list.'),
  list: {
    radius: dimension('{radius.control}', 'Raio de cada lista do pick-list.'),
    background: color('{color.surface.1}', 'Fundo de cada lista do pick-list.'),
    borderColor: color('{color.line.default}', 'Borda de cada lista do pick-list.'),
  },
  header: {
    paddingX: dimension('0.75rem', 'Padding horizontal do cabeçalho de lista do pick-list.'),
    paddingY: dimension('0.5rem', 'Padding vertical do cabeçalho de lista do pick-list.'),
    fontWeight: fontWeight('500', 'Peso da fonte do cabeçalho de lista do pick-list.'),
    background: color('{color.surface.3}', 'Fundo do cabeçalho de lista do pick-list.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do cabeçalho de lista do pick-list.'),
  },
  filter: {
    padding: dimension('0.5rem', 'Padding da área do filtro do pick-list.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do filtro do pick-list.'),
    field: {
      height: dimension('{control.height.sm}', 'Altura do campo de filtro do pick-list.'),
      radius: dimension('{radius.control}', 'Raio do campo de filtro do pick-list.'),
      paddingX: dimension('{control.paddingX.sm}', 'Padding horizontal do campo de filtro do pick-list.'),
      fontSize: dimension('{text.sm}', 'Tamanho de fonte do campo de filtro do pick-list.'),
      background: color('{color.surface.1}', 'Fundo do campo de filtro do pick-list.'),
      borderColor: color('{color.line.strong}', 'Borda do campo de filtro do pick-list.'),
      focus: {
        ringColor: color('{color.focus}', 'Anel de foco do campo de filtro do pick-list.'),
      },
    },
  },
  items: {
    padding: dimension('0.25rem', 'Padding da área de itens de cada lista do pick-list.'),
  },
  item: {
    radius: dimension('{radius.control}', 'Raio do item do pick-list.'),
    paddingX: dimension('0.75rem', 'Padding horizontal do item do pick-list.'),
    paddingY: dimension('0.5rem', 'Padding vertical do item do pick-list.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do item do pick-list sob o ponteiro.'),
    },
    selected: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo do item selecionado do pick-list.'),
      color: color('{color.primary.default}', 'Texto do item selecionado do pick-list.'),
    },
  },
  controls: {
    gap: dimension('0.5rem', 'Espaço entre os botões de transferência do pick-list.'),
  },
  button: {
    radius: dimension('{radius.control}', 'Raio do botão de transferência do pick-list.'),
    color: color('{color.fg.default}', 'Seta do botão de transferência do pick-list.'),
    borderColor: color('{color.line.strong}', 'Borda do botão de transferência do pick-list.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de transferência do pick-list sob o ponteiro.'),
    },
    disabled: {
      opacity: number('0.4', 'Opacidade do botão de transferência desabilitado do pick-list.'),
    },
  },
} satisfies SmzTokenGroup;
