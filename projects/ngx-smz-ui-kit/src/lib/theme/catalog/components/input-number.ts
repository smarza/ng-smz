import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number } from './helpers';

/** Tokens de `ui-input-number`. */
export const INPUT_NUMBER_TOKENS = {
  background: color('{color.surface.1}', 'Fundo do campo numérico.'),
  color: color('{color.fg.default}', 'Texto digitado no campo numérico.'),
  borderColor: color('{color.line.strong}', 'Borda do campo numérico.'),
  radius: dimension('{radius.control}', 'Raio do campo numérico.'),
  height: dimension('{control.height.md}', 'Altura do campo numérico.'),
  paddingX: dimension('{input.paddingX.md}', 'Padding horizontal do campo numérico.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte do campo numérico.'),
  duration: duration('{duration.default}', 'Duração da transição de cor do campo numérico.'),
  placeholder: {
    color: color('{color.fg.subtle}', 'Texto de placeholder do campo numérico.'),
  },
  focus: {
    borderColor: color('{color.focus}', 'Borda do campo numérico em foco.'),
    ringColor: color('{color.focus}', 'Anel de foco do campo numérico.'),
  },
  disabled: {
    opacity: number('{opacity.disabled}', 'Opacidade do campo numérico desabilitado.'),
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
