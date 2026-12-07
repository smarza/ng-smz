import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number } from './helpers';

/** Tokens de `input[smzInputText]` e `textarea[smzTextarea]`. */
export const INPUT_TOKENS = {
  background: color('{color.surface.1}', 'Fundo do campo de texto.'),
  color: color('{color.fg.default}', 'Texto digitado no campo de texto.'),
  borderColor: color('{color.line.strong}', 'Borda do campo de texto.'),
  radius: dimension('{radius.control}', 'Raio do campo de texto.'),
  duration: duration('{duration.default}', 'Duração da transição de cor do campo de texto.'),
  placeholder: {
    color: color('{color.fg.subtle}', 'Texto de placeholder do campo de texto.'),
  },
  focus: {
    borderColor: color('{color.focus}', 'Borda do campo de texto em foco.'),
    ringColor: color('{color.focus}', 'Anel de foco do campo de texto.'),
  },
  invalid: {
    borderColor: color('{color.danger.default}', 'Borda do campo de texto inválido.'),
  },
  disabled: {
    opacity: number('{opacity.disabled}', 'Opacidade do campo de texto desabilitado.'),
    background: color('{input.background}', 'Fundo do campo de texto e da área de texto desabilitados.'),
    color: color('{input.color}', 'Texto do campo de texto e da área de texto desabilitados.'),
    borderColor: color('{input.borderColor}', 'Borda do campo de texto e da área de texto desabilitados.'),
  },
  sm: {
    height: dimension('{control.height.sm}', 'Altura do campo de texto pequeno.'),
    paddingX: dimension('{input.paddingX.sm}', 'Padding horizontal do campo de texto pequeno.'),
    fontSize: dimension('{text.sm}', 'Tamanho de fonte do campo de texto pequeno.'),
  },
  md: {
    height: dimension('{control.height.md}', 'Altura do campo de texto padrão.'),
    paddingX: dimension('{input.paddingX.md}', 'Padding horizontal do campo de texto padrão e da área de texto.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do campo de texto padrão e da área de texto.'),
  },
  lg: {
    height: dimension('{control.height.lg}', 'Altura do campo de texto grande.'),
    paddingX: dimension('{control.paddingX.lg}', 'Padding horizontal do campo de texto grande.'),
    fontSize: dimension('{text.lg}', 'Tamanho de fonte do campo de texto grande.'),
  },
  textarea: {
    height: dimension('{control.height.md}', 'Altura mínima da área de texto.'),
    paddingY: dimension('0.5rem', 'Padding vertical da área de texto.'),
  },
} satisfies SmzTokenGroup;
