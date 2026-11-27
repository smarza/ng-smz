import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, number } from './helpers';

/** Tokens de `ui-listbox`. */
export const LISTBOX_TOKENS = {
  radius: dimension('{radius.control}', 'Raio da listbox.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte da listbox.'),
  background: color('{color.surface.1}', 'Fundo da listbox.'),
  color: color('{color.fg.default}', 'Texto da listbox.'),
  borderColor: color('{color.line.default}', 'Borda da listbox.'),
  header: {
    padding: dimension('0.5rem', 'Padding do cabeçalho da listbox.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do cabeçalho da listbox.'),
  },
  filter: {
    padding: dimension('0.5rem', 'Padding da área do filtro da listbox.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do filtro da listbox.'),
  },
  footer: {
    padding: dimension('0.5rem', 'Padding do rodapé da listbox.'),
    borderColor: color('{color.line.default}', 'Divisor acima do rodapé da listbox.'),
  },
  list: {
    padding: dimension('0.25rem', 'Padding da lista de itens da listbox.'),
  },
  option: {
    gap: dimension('0.5rem', 'Espaço entre a caixa de marcação e o rótulo do item da listbox.'),
    radius: dimension('{radius.control}', 'Raio do item da listbox.'),
    paddingX: dimension('0.75rem', 'Padding horizontal do item da listbox.'),
    paddingY: dimension('0.5rem', 'Padding vertical do item da listbox.'),
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do item da listbox.'),
    },
    hover: {
      background: color('{color.surface.3}', 'Fundo do item da listbox sob o ponteiro.'),
    },
    selected: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo do item selecionado da listbox.'),
      color: color('{color.primary.default}', 'Texto do item selecionado da listbox.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade do item desabilitado da listbox.'),
    },
  },
  checkbox: {
    radius: dimension('0.25rem', 'Raio da caixa de marcação da listbox.'),
    background: color('{color.surface.1}', 'Fundo da caixa de marcação desmarcada da listbox.'),
    borderColor: color('{color.line.strong}', 'Borda da caixa de marcação desmarcada da listbox.'),
    checked: {
      background: color('{color.primary.default}', 'Fundo da caixa de marcação marcada da listbox.'),
      color: color('{color.primary.contrast}', 'Ícone da caixa de marcação marcada da listbox.'),
      borderColor: color('{color.primary.default}', 'Borda da caixa de marcação marcada da listbox.'),
    },
  },
  empty: {
    color: color('{color.fg.muted}', 'Texto da mensagem de lista vazia da listbox.'),
  },
} satisfies SmzTokenGroup;
