import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number } from './helpers';

/** Tokens de `ui-input-number`. */
export const INPUT_NUMBER_TOKENS = {
  background: color('{input.background}', 'Fundo do campo numérico.'),
  color: color('{input.color}', 'Texto digitado no campo numérico.'),
  borderColor: color('{input.borderColor}', 'Borda do campo numérico.'),
  radius: dimension('{input.radius}', 'Raio do campo numérico.'),
  height: dimension('{input.md.height}', 'Altura do campo numérico.'),
  paddingX: dimension('{input.md.paddingX}', 'Padding horizontal do campo numérico.'),
  fontSize: dimension('{input.md.fontSize}', 'Tamanho de fonte do campo numérico.'),
  duration: duration('{input.duration}', 'Duração da transição de cor do campo numérico.'),
  placeholder: {
    color: color('{input.placeholder.color}', 'Texto de placeholder do campo numérico.'),
  },
  focus: {
    borderColor: color('{input.focus.borderColor}', 'Borda do campo numérico em foco.'),
    ringColor: color('{input.focus.ringColor}', 'Anel de foco do campo numérico.'),
  },
  disabled: {
    opacity: number('{input.disabled.opacity}', 'Opacidade do campo numérico desabilitado.'),
    background: color('{input.disabled.background}', 'Fundo do campo numérico desabilitado.'),
    color: color('{input.disabled.color}', 'Texto do campo numérico desabilitado.'),
    borderColor: color('{input.disabled.borderColor}', 'Borda do campo numérico desabilitado.'),
  },
  clear: {
    size: dimension('1.5rem', 'Largura e altura do botão de limpar do campo numérico.'),
    radius: dimension('{radius.pill}', 'Raio do botão de limpar do campo numérico.'),
    color: color('{color.fg.muted}', 'Ícone do botão de limpar do campo numérico.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de limpar do campo numérico sob o ponteiro.'),
    },
  },
  stepper: {
    radius: dimension('{radius.control}', 'Raio do lado direito do grupo de botões de incremento do campo numérico.'),
    borderColor: color('{color.line.strong}', 'Divisores do grupo de botões de incremento do campo numérico.'),
    button: {
      background: color('{color.surface.1}', 'Fundo dos botões de aumentar e diminuir do campo numérico.'),
      color: color('{color.fg.muted}', 'Ícone dos botões de aumentar e diminuir do campo numérico.'),
      hover: {
        background: color('{color.surface.3}', 'Fundo dos botões de aumentar e diminuir do campo numérico sob o ponteiro.'),
      },
      disabled: {
        opacity: number('{opacity.disabled}', 'Opacidade dos botões de aumentar e diminuir do campo numérico desabilitado.'),
      },
    },
  },
} satisfies SmzTokenGroup;
