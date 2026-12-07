import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number, shadow } from './helpers';

/** Tokens de `ui-auto-complete`. */
export const AUTO_COMPLETE_TOKENS = {
  field: {
    height: dimension('{input.md.height}', 'Altura do campo do auto-complete.'),
    radius: dimension('{input.radius}', 'Raio do campo do auto-complete.'),
    paddingX: dimension('{input.md.paddingX}', 'Padding horizontal do campo do auto-complete.'),
    fontSize: dimension('{input.md.fontSize}', 'Tamanho de fonte do campo do auto-complete.'),
    background: color('{input.background}', 'Fundo do campo do auto-complete.'),
    color: color('{input.color}', 'Texto digitado no campo do auto-complete.'),
    borderColor: color('{input.borderColor}', 'Borda do campo do auto-complete.'),
    duration: duration('{input.duration}', 'Duração da transição de cor do campo do auto-complete.'),
    focus: {
      borderColor: color('{input.focus.borderColor}', 'Borda do campo do auto-complete em foco.'),
      ringColor: color('{input.focus.ringColor}', 'Anel de foco do campo do auto-complete.'),
    },
    invalid: {
      borderColor: color('{input.invalid.borderColor}', 'Borda do campo do auto-complete inválido.'),
    },
    disabled: {
      opacity: number('{input.disabled.opacity}', 'Opacidade do campo do auto-complete desabilitado.'),
      background: color('{autoComplete.field.background}', 'Fundo do campo do auto-complete desabilitado.'),
      color: color('{autoComplete.field.color}', 'Texto do campo do auto-complete desabilitado.'),
      borderColor: color('{autoComplete.field.borderColor}', 'Borda do campo do auto-complete desabilitado.'),
    },
  },
  placeholder: {
    color: color('{color.fg.subtle}', 'Texto do placeholder do auto-complete.'),
  },
  clear: {
    radius: dimension('{radius.pill}', 'Raio do botão de limpar do auto-complete.'),
    color: color('{color.fg.muted}', 'Ícone do botão de limpar do auto-complete.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de limpar do auto-complete sob o ponteiro.'),
    },
  },
  dropdown: {
    radius: dimension('{radius.control}', 'Raio dos cantos direitos do botão de sugestões do auto-complete.'),
    color: color('{color.fg.muted}', 'Seta do botão de sugestões do auto-complete.'),
    hover: {
      color: color('{color.fg.default}', 'Seta do botão de sugestões do auto-complete sob o ponteiro.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade do botão de sugestões do auto-complete desabilitado.'),
    },
  },
  panel: {
    offset: dimension('4px', 'Distância entre o campo e o painel de sugestões do auto-complete.'),
    maxHeight: dimension('18rem', 'Altura máxima do painel de sugestões do auto-complete.'),
    radius: dimension('{radius.overlay}', 'Raio do painel de sugestões do auto-complete.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do painel de sugestões do auto-complete.'),
    background: color('{color.surface.2}', 'Fundo do painel de sugestões do auto-complete.'),
    color: color('{color.fg.default}', 'Texto do painel de sugestões do auto-complete.'),
    borderColor: color('{color.line.default}', 'Borda do painel de sugestões do auto-complete.'),
    shadow: shadow('{shadow.overlay}', 'Sombra do painel de sugestões do auto-complete.'),
  },
  list: {
    padding: dimension('0.25rem', 'Padding da lista de sugestões do auto-complete.'),
  },
  option: {
    radius: dimension('{radius.control}', 'Raio da sugestão do auto-complete.'),
    paddingX: dimension('0.75rem', 'Padding horizontal da sugestão do auto-complete.'),
    paddingY: dimension('0.5rem', 'Padding vertical da sugestão do auto-complete.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo da sugestão do auto-complete sob o ponteiro ou ativa pelo teclado.'),
    },
  },
  empty: {
    color: color('{color.fg.muted}', 'Texto da mensagem de lista vazia do auto-complete.'),
  },
} satisfies SmzTokenGroup;
