import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, duration, fontWeight } from './helpers';

/** Tokens de `ui-tree`. */
export const TREE_TOKENS = {
  radius: dimension('{radius.control}', 'Raio da árvore.'),
  padding: dimension('0.5rem', 'Padding da árvore.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte da árvore.'),
  background: color('{color.surface.1}', 'Fundo da árvore.'),
  color: color('{color.fg.default}', 'Texto da árvore.'),
  borderColor: color('{color.line.default}', 'Borda da árvore.'),
  loading: {
    background: color(alpha('{color.surface.1}', 70), 'Véu sobre a árvore em carregamento.'),
    icon: {
      fontSize: dimension('{text.xl}', 'Tamanho do ícone de carregamento da árvore.'),
    },
  },
  header: {
    margin: dimension('0.5rem', 'Espaço abaixo do cabeçalho da árvore.'),
    /**
     * Título do cabeçalho do `smz-ui-tree` (@ngx-smz/core). Os padrões seguem o `<h3 class="m-2">` que o título era antes
     * (margem `m-2`, negrito), sem depender do estilo global de heading do app.
     */
    title: {
      fontSize: dimension('1.0625rem', 'Tamanho de fonte do título do cabeçalho do smz-ui-tree.'),
      fontWeight: fontWeight('700', 'Peso da fonte do título do cabeçalho do smz-ui-tree.'),
      color: color('{color.fg.default}', 'Cor do título do cabeçalho do smz-ui-tree.'),
      margin: dimension('0.5rem', 'Margem do título do cabeçalho do smz-ui-tree (abreviação CSS).'),
    },
  },
  footer: {
    margin: dimension('0.5rem', 'Espaço acima do rodapé da árvore.'),
  },
  filter: {
    margin: dimension('0.5rem', 'Espaço abaixo do filtro da árvore.'),
    field: {
      height: dimension('{control.height.sm}', 'Altura do campo de filtro da árvore.'),
      radius: dimension('{radius.control}', 'Raio do campo de filtro da árvore.'),
      paddingX: dimension('{control.paddingX.sm}', 'Padding horizontal do campo de filtro da árvore.'),
      fontSize: dimension('{text.sm}', 'Tamanho de fonte do campo de filtro da árvore.'),
      background: color('{color.surface.1}', 'Fundo do campo de filtro da árvore.'),
      borderColor: color('{color.line.strong}', 'Borda do campo de filtro da árvore.'),
      focus: {
        ringColor: color('{color.focus}', 'Anel de foco do campo de filtro da árvore.'),
      },
    },
  },
  node: {
    gap: dimension('0.25rem', 'Espaço entre o botão de expandir, a caixa de marcação, o ícone e o rótulo do nó da árvore.'),
    radius: dimension('{radius.control}', 'Raio do nó da árvore.'),
    paddingX: dimension('0.5rem', 'Padding à direita do nó da árvore (e horizontal da mensagem de árvore vazia).'),
    paddingY: dimension('0.25rem', 'Padding vertical do nó da árvore.'),
    duration: duration('{duration.default}', 'Duração da transição de cor do nó da árvore.'),
    focus: {
      ringColor: color('{color.focus}', 'Anel de foco do nó da árvore.'),
    },
    hover: {
      background: color('{color.surface.3}', 'Fundo do nó da árvore sob o ponteiro.'),
    },
    selected: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo do nó selecionado da árvore.'),
      color: color('{color.primary.default}', 'Texto do nó selecionado da árvore.'),
    },
    drop: {
      ringColor: color('{color.primary.default}', 'Anel do nó da árvore que vai receber o nó arrastado como filho.'),
    },
  },
  dropIndicator: {
    background: color('{color.primary.default}', 'Linha que mostra onde o nó arrastado será solto, acima ou abaixo de um nó da árvore.'),
  },
  toggler: {
    size: dimension('1.5rem', 'Largura e altura do botão de expandir da árvore.'),
    radius: dimension('{radius.pill}', 'Raio do botão de expandir da árvore.'),
    color: color('{color.fg.muted}', 'Seta do botão de expandir da árvore.'),
    duration: duration('{duration.default}', 'Duração do giro da seta do botão de expandir da árvore.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do botão de expandir da árvore sob o ponteiro.'),
    },
  },
  checkbox: {
    radius: dimension('0.25rem', 'Raio da caixa de marcação da árvore.'),
    background: color('{color.surface.1}', 'Fundo da caixa de marcação desmarcada da árvore.'),
    borderColor: color('{color.line.strong}', 'Borda da caixa de marcação desmarcada da árvore.'),
    checked: {
      background: color('{color.primary.default}', 'Fundo da caixa de marcação marcada da árvore.'),
      color: color('{color.primary.contrast}', 'Ícone da caixa de marcação marcada da árvore.'),
      borderColor: color('{color.primary.default}', 'Borda da caixa de marcação marcada da árvore.'),
    },
    partial: {
      background: color(alpha('{color.primary.default}', 20), 'Fundo da caixa de marcação parcialmente marcada da árvore.'),
      color: color('{color.primary.default}', 'Ícone da caixa de marcação parcialmente marcada da árvore.'),
      borderColor: color('{color.primary.default}', 'Borda da caixa de marcação parcialmente marcada da árvore.'),
    },
  },
  empty: {
    color: color('{color.fg.muted}', 'Texto da mensagem de árvore vazia.'),
  },
} satisfies SmzTokenGroup;
