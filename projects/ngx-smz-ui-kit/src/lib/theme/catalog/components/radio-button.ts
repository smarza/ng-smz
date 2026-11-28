import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number } from './helpers';

/** Tokens de `ui-radio-button`. */
export const RADIO_BUTTON_TOKENS = {
  gap: dimension('0.5rem', 'Espaço entre o círculo do radio e o rótulo.'),
  color: color('{color.fg.default}', 'Texto do rótulo do radio.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte do rótulo do radio.'),
  focus: {
    ringColor: color('{color.focus}', 'Cor do anel de foco do círculo do radio.'),
  },
  disabled: {
    opacity: number('{opacity.disabled}', 'Opacidade do radio desabilitado.'),
  },
  box: {
    size: dimension('1.25rem', 'Largura e altura do círculo do radio.'),
    radius: dimension('{radius.pill}', 'Raio do círculo do radio.'),
    background: color('{color.surface.1}', 'Fundo do círculo do radio desmarcado.'),
    borderColor: color('{color.line.strong}', 'Borda do círculo do radio desmarcado.'),
    borderWidth: dimension('1px', 'Espessura da borda do círculo do radio.'),
    duration: duration('{duration.default}', 'Duração da transição de cor do círculo do radio.'),
    checked: {
      background: color('transparent', 'Fundo do círculo do radio selecionado (atrás do ponto). Transparente por padrão.'),
      borderColor: color('{color.primary.default}', 'Borda do círculo do radio selecionado.'),
    },
    invalid: {
      borderColor: color('{color.danger.default}', 'Borda do círculo do radio quando o controle está inválido e sujo.'),
    },
  },
  dot: {
    size: dimension('0.625rem', 'Largura e altura do ponto central do radio selecionado.'),
    radius: dimension('{radius.pill}', 'Raio do ponto central do radio selecionado.'),
    background: color('{color.primary.default}', 'Cor do ponto central do radio selecionado.'),
  },
} satisfies SmzTokenGroup;
