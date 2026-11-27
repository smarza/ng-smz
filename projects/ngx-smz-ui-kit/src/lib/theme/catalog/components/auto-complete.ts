import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number, shadow } from './helpers';

/** Tokens de `ui-auto-complete`. */
export const AUTO_COMPLETE_TOKENS = {
  field: {
    height: dimension('{control.height.md}', 'Altura do campo do auto-complete.'),
    radius: dimension('{radius.control}', 'Raio do campo do auto-complete.'),
    paddingX: dimension('{input.paddingX.md}', 'Padding horizontal do campo do auto-complete.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do campo do auto-complete.'),
    background: color('{color.surface.1}', 'Fundo do campo do auto-complete.'),
    color: color('{color.fg.default}', 'Texto digitado no campo do auto-complete.'),
    borderColor: color('{color.line.strong}', 'Borda do campo do auto-complete.'),
    duration: duration('{duration.default}', 'Duração da transição de cor do campo do auto-complete.'),
    focus: {
      borderColor: color('{color.focus}', 'Borda do campo do auto-complete em foco.'),
      ringColor: color('{color.focus}', 'Anel de foco do campo do auto-complete.'),
    },
    invalid: {
      borderColor: color('{color.danger.default}', 'Borda do campo do auto-complete inválido.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade do campo do auto-complete desabilitado.'),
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
