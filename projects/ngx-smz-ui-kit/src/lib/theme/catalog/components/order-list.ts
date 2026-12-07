import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, fontWeight, number } from './helpers';

/** Tokens de `ui-order-list`. Os padrões seguem os do `pickList`, de onde vêm a lista e os botões. */
export const ORDER_LIST_TOKENS = {
  gap: dimension('0.75rem', 'Espaço entre os botões de ordem e a lista do order-list.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte do order-list.'),
  color: color('{color.fg.default}', 'Texto do order-list.'),
  disabled: {
    opacity: number('{opacity.disabled}', 'Opacidade do order-list desabilitado.'),
  },
  list: {
    radius: dimension('{radius.control}', 'Raio da lista do order-list.'),
    background: color('{color.surface.1}', 'Fundo da lista do order-list.'),
    borderColor: color('{color.line.default}', 'Borda da lista do order-list.'),
  },
  header: {
    paddingX: dimension('0.75rem', 'Padding horizontal do cabeçalho do order-list.'),
    paddingY: dimension('0.5rem', 'Padding vertical do cabeçalho do order-list.'),
    fontWeight: fontWeight('500', 'Peso da fonte do cabeçalho do order-list.'),
    background: color('{color.surface.3}', 'Fundo do cabeçalho do order-list.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do cabeçalho do order-list.'),
  },
  items: {
    padding: dimension('0.25rem', 'Padding da área de itens do order-list.'),
  },
  item: {
    radius: dimension('{radius.control}', 'Raio do item do order-list.'),
    paddingX: dimension('0.75rem', 'Padding horizontal do item do order-list.'),
    paddingY: dimension('0.5rem', 'Padding vertical do item do order-list.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do item do order-list sob o ponteiro.'),
    },
    selected: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo do item selecionado do order-list.'),
      color: color('{color.primary.default}', 'Texto do item selecionado do order-list.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do item do order-list.'),
    },
  },
  controls: {
    gap: dimension('0.5rem', 'Espaço entre os botões de ordem do order-list.'),
  },
  button: {
    height: dimension('2rem', 'Altura do botão de ordem do order-list.'),
    width: dimension('2.5rem', 'Largura do botão de ordem do order-list.'),
    radius: dimension('{radius.control}', 'Raio do botão de ordem do order-list.'),
    color: color('{color.fg.default}', 'Seta do botão de ordem do order-list.'),
    borderColor: color('{color.line.strong}', 'Borda do botão de ordem do order-list.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de ordem do order-list sob o ponteiro.'),
    },
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do botão de ordem do order-list.'),
    },
    disabled: {
      opacity: number('0.4', 'Opacidade do botão de ordem desabilitado do order-list.'),
    },
  },
} satisfies SmzTokenGroup;
