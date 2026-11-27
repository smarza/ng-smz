import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, duration, number, shadow } from './helpers';

/** Tokens de `ui-select`. */
export const SELECT_TOKENS = {
  trigger: {
    height: dimension('{control.height.md}', 'Altura do campo do select.'),
    gap: dimension('0.5rem', 'Espaço entre o valor, o botão de limpar e a seta do select.'),
    radius: dimension('{radius.control}', 'Raio do campo do select.'),
    paddingX: dimension('{input.paddingX.md}', 'Padding horizontal do campo do select.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do campo do select.'),
    background: color('{color.surface.1}', 'Fundo do campo do select.'),
    color: color('{color.fg.default}', 'Texto do valor selecionado no campo do select.'),
    borderColor: color('{color.line.strong}', 'Borda do campo do select.'),
    duration: duration('{duration.default}', 'Duração da transição de cor do campo do select.'),
    focus: {
      borderColor: color('{color.focus}', 'Borda do campo do select em foco.'),
      ringColor: color('{color.focus}', 'Anel de foco do campo do select.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade do campo do select desabilitado.'),
    },
  },
  placeholder: {
    color: color('{color.fg.subtle}', 'Texto do placeholder do select.'),
  },
  clear: {
    radius: dimension('{radius.pill}', 'Raio do botão de limpar do select.'),
    color: color('{color.fg.muted}', 'Ícone do botão de limpar do select.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de limpar do select sob o ponteiro.'),
    },
  },
  chevron: {
    color: color('{color.fg.muted}', 'Seta do campo do select.'),
  },
  panel: {
    offset: dimension('4px', 'Distância entre o campo e o painel do select.'),
    maxHeight: dimension('18rem', 'Altura máxima do painel do select.'),
    radius: dimension('{radius.overlay}', 'Raio do painel do select.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do painel do select.'),
    background: color('{color.surface.2}', 'Fundo do painel do select.'),
    color: color('{color.fg.default}', 'Texto do painel do select.'),
    borderColor: color('{color.line.default}', 'Borda do painel do select.'),
    shadow: shadow('{shadow.overlay}', 'Sombra do painel do select.'),
  },
  filter: {
    padding: dimension('0.5rem', 'Padding da área do filtro no painel do select.'),
    borderColor: color('{color.line.default}', 'Divisor entre o filtro e a lista do select.'),
  },
  list: {
    padding: dimension('0.25rem', 'Padding da lista de opções do select.'),
  },
  option: {
    radius: dimension('{radius.control}', 'Raio da opção do select.'),
    paddingX: dimension('0.75rem', 'Padding horizontal da opção do select.'),
    paddingY: dimension('0.5rem', 'Padding vertical da opção do select.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo da opção do select sob o ponteiro ou ativa pelo teclado.'),
    },
    selected: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo da opção selecionada do select.'),
      color: color('{color.primary.default}', 'Texto da opção selecionada do select.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade da opção desabilitada do select.'),
    },
  },
  empty: {
    color: color('{color.fg.muted}', 'Texto da mensagem de lista vazia do select.'),
  },
} satisfies SmzTokenGroup;
