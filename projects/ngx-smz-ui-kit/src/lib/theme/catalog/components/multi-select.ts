import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, duration, number, shadow } from './helpers';

/** Tokens de `ui-multi-select`. */
export const MULTI_SELECT_TOKENS = {
  trigger: {
    height: dimension('{input.md.height}', 'Altura do campo do multi-select.'),
    gap: dimension('0.5rem', 'Espaço entre o valor, o botão de limpar e a seta do multi-select.'),
    radius: dimension('{input.radius}', 'Raio do campo do multi-select.'),
    paddingX: dimension('{input.md.paddingX}', 'Padding horizontal do campo do multi-select.'),
    fontSize: dimension('{input.md.fontSize}', 'Tamanho de fonte do campo do multi-select.'),
    background: color('{input.background}', 'Fundo do campo do multi-select.'),
    color: color('{input.color}', 'Texto dos valores selecionados no campo do multi-select.'),
    borderColor: color('{input.borderColor}', 'Borda do campo do multi-select.'),
    duration: duration('{input.duration}', 'Duração da transição de cor do campo do multi-select.'),
    focus: {
      borderColor: color('{input.focus.borderColor}', 'Borda do campo do multi-select em foco.'),
      ringColor: color('{input.focus.ringColor}', 'Anel de foco do campo do multi-select.'),
    },
    invalid: {
      borderColor: color('{input.invalid.borderColor}', 'Borda do campo do multi-select quando o controle está inválido e sujo.'),
    },
    disabled: {
      opacity: number('{input.disabled.opacity}', 'Opacidade do campo do multi-select desabilitado.'),
      background: color('{multiSelect.trigger.background}', 'Fundo do campo do multi-select desabilitado.'),
      color: color('{multiSelect.trigger.color}', 'Texto do campo do multi-select desabilitado.'),
      borderColor: color('{multiSelect.trigger.borderColor}', 'Borda do campo do multi-select desabilitado.'),
    },
  },
  placeholder: {
    color: color('{input.placeholder.color}', 'Texto do placeholder do multi-select.'),
  },
  clear: {
    radius: dimension('{radius.pill}', 'Raio do botão de limpar do multi-select.'),
    color: color('{color.fg.muted}', 'Ícone do botão de limpar do multi-select.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de limpar do multi-select sob o ponteiro.'),
    },
  },
  chevron: {
    color: color('{color.fg.muted}', 'Seta do campo do multi-select.'),
  },
  panel: {
    offset: dimension('4px', 'Distância entre o campo e o painel do multi-select.'),
    maxHeight: dimension('18rem', 'Altura máxima do painel do multi-select.'),
    radius: dimension('{radius.overlay}', 'Raio do painel do multi-select.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do painel do multi-select.'),
    background: color('{color.surface.2}', 'Fundo do painel do multi-select.'),
    color: color('{color.fg.default}', 'Texto do painel do multi-select.'),
    borderColor: color('{color.line.default}', 'Borda do painel do multi-select.'),
    shadow: shadow('{shadow.overlay}', 'Sombra do painel do multi-select.'),
  },
  header: {
    gap: dimension('0.5rem', 'Espaço entre o "selecionar todos" e o filtro no cabeçalho do painel do multi-select.'),
    padding: dimension('0.5rem', 'Padding do cabeçalho do painel do multi-select.'),
    borderColor: color('{color.line.default}', 'Divisor entre o cabeçalho e a lista do multi-select.'),
  },
  list: {
    padding: dimension('0.25rem', 'Padding da lista de opções do multi-select.'),
  },
  option: {
    gap: dimension('0.5rem', 'Espaço entre a caixa de marcação e o rótulo da opção do multi-select.'),
    radius: dimension('{radius.control}', 'Raio da opção do multi-select.'),
    paddingX: dimension('0.75rem', 'Padding horizontal da opção do multi-select.'),
    paddingY: dimension('0.5rem', 'Padding vertical da opção do multi-select.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo da opção do multi-select sob o ponteiro ou ativa pelo teclado.'),
    },
    selected: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo da opção marcada do multi-select.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade da opção desabilitada do multi-select.'),
    },
  },
  checkbox: {
    radius: dimension('0.25rem', 'Raio da caixa de marcação do multi-select.'),
    background: color('{color.surface.1}', 'Fundo da caixa de marcação desmarcada do multi-select.'),
    borderColor: color('{color.line.strong}', 'Borda da caixa de marcação desmarcada do multi-select.'),
    checked: {
      background: color('{color.primary.default}', 'Fundo da caixa de marcação marcada do multi-select.'),
      color: color('{color.primary.contrast}', 'Ícone da caixa de marcação marcada do multi-select.'),
      borderColor: color('{color.primary.default}', 'Borda da caixa de marcação marcada do multi-select.'),
    },
  },
  empty: {
    color: color('{color.fg.muted}', 'Texto da mensagem de lista vazia do multi-select.'),
  },
} satisfies SmzTokenGroup;
