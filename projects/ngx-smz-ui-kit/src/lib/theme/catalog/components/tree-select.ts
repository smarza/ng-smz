import { SmzTokenGroup } from '../token.models';
import { color, dimension, duration, number, shadow } from './helpers';

/** Tokens de `ui-tree-select`. A árvore dentro do painel usa os tokens de `ui-tree`. */
export const TREE_SELECT_TOKENS = {
  trigger: {
    height: dimension('{input.md.height}', 'Altura do campo do tree-select.'),
    gap: dimension('0.5rem', 'Espaço entre o valor, o botão de limpar e a seta do tree-select.'),
    radius: dimension('{input.radius}', 'Raio do campo do tree-select.'),
    paddingX: dimension('{input.md.paddingX}', 'Padding horizontal do campo do tree-select.'),
    fontSize: dimension('{input.md.fontSize}', 'Tamanho de fonte do campo do tree-select.'),
    background: color('{input.background}', 'Fundo do campo do tree-select.'),
    color: color('{input.color}', 'Texto dos nós selecionados no campo do tree-select.'),
    borderColor: color('{input.borderColor}', 'Borda do campo do tree-select.'),
    duration: duration('{input.duration}', 'Duração da transição de cor do campo do tree-select.'),
    focus: {
      borderColor: color('{input.focus.borderColor}', 'Borda do campo e do filtro do tree-select em foco.'),
      ringColor: color('{input.focus.ringColor}', 'Anel de foco do campo e do filtro do tree-select.'),
    },
    invalid: {
      borderColor: color('{input.invalid.borderColor}', 'Borda do campo do tree-select quando o controle está inválido e sujo.'),
    },
    disabled: {
      opacity: number('{input.disabled.opacity}', 'Opacidade do campo do tree-select desabilitado.'),
      background: color('{treeSelect.trigger.background}', 'Fundo do campo do tree-select desabilitado.'),
      color: color('{treeSelect.trigger.color}', 'Texto do campo do tree-select desabilitado.'),
      borderColor: color('{treeSelect.trigger.borderColor}', 'Borda do campo do tree-select desabilitado.'),
    },
  },
  placeholder: {
    color: color('{input.placeholder.color}', 'Texto do placeholder do tree-select.'),
  },
  clear: {
    radius: dimension('{radius.pill}', 'Raio do botão de limpar do tree-select.'),
    color: color('{color.fg.muted}', 'Ícone do botão de limpar do tree-select.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de limpar do tree-select sob o ponteiro.'),
    },
  },
  chevron: {
    color: color('{color.fg.muted}', 'Seta do campo do tree-select.'),
  },
  panel: {
    offset: dimension('4px', 'Distância entre o campo e o painel do tree-select.'),
    maxHeight: dimension('20rem', 'Altura máxima do painel do tree-select.'),
    padding: dimension('0.25rem', 'Padding do painel do tree-select.'),
    radius: dimension('{radius.overlay}', 'Raio do painel do tree-select.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do painel do tree-select.'),
    background: color('{color.surface.2}', 'Fundo do painel do tree-select.'),
    color: color('{color.fg.default}', 'Texto do painel do tree-select.'),
    borderColor: color('{color.line.default}', 'Borda do painel do tree-select.'),
    shadow: shadow('{shadow.overlay}', 'Sombra do painel do tree-select.'),
  },
  filter: {
    padding: dimension('0.25rem', 'Padding da área do filtro no painel do tree-select.'),
    field: {
      height: dimension('{control.height.sm}', 'Altura do campo de filtro do tree-select.'),
      radius: dimension('{radius.control}', 'Raio do campo de filtro do tree-select.'),
      paddingX: dimension('{input.paddingX.sm}', 'Padding horizontal do campo de filtro do tree-select.'),
      fontSize: dimension('{text.sm}', 'Tamanho de fonte do campo de filtro do tree-select.'),
      background: color('{color.surface.1}', 'Fundo do campo de filtro do tree-select.'),
      borderColor: color('{color.line.strong}', 'Borda do campo de filtro do tree-select.'),
    },
  },
} satisfies SmzTokenGroup;
