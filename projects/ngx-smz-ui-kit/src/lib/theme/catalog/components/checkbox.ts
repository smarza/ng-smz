import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number } from './helpers';

/** Tokens de `ui-checkbox`. */
export const CHECKBOX_TOKENS = {
  gap: dimension('0.5rem', 'Espaço entre a caixa do checkbox e o rótulo.'),
  color: color('{color.fg.default}', 'Texto do rótulo do checkbox.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte do rótulo do checkbox.'),
  focus: {
    ringColor: color('{color.focus}', 'Cor do anel de foco da caixa do checkbox.'),
  },
  disabled: {
    opacity: number('{opacity.disabled}', 'Opacidade do checkbox desabilitado.'),
  },
  box: {
    size: dimension('1.25rem', 'Largura e altura da caixa do checkbox.'),
    radius: dimension('0.25rem', 'Raio da caixa do checkbox.'),
    background: color('{color.surface.1}', 'Fundo da caixa do checkbox desmarcado.'),
    borderColor: color('{color.line.strong}', 'Borda da caixa do checkbox desmarcado.'),
    borderWidth: dimension('1px', 'Espessura da borda da caixa do checkbox.'),
    duration: duration('{duration.default}', 'Duração da transição de cor da caixa do checkbox.'),
    checked: {
      background: color('{color.primary.default}', 'Fundo da caixa do checkbox marcado.'),
      borderColor: color('{color.primary.default}', 'Borda da caixa do checkbox marcado.'),
      color: color('{color.primary.contrast}', 'Cor do ícone de marcação do checkbox.'),
    },
    invalid: {
      borderColor: color('{color.danger.default}', 'Borda da caixa do checkbox quando o controle está inválido e sujo.'),
    },
  },
  icon: {
    size: dimension('0.875rem', 'Largura e altura do ícone de marcação do checkbox.'),
  },
} satisfies SmzTokenGroup;
