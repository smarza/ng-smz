import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, fontWeight, number, shadow } from './helpers';

/**
 * Tokens de `smz-ui-table` (`@ngx-smz/core`, módulo `smz-tables`). Lidos em CSS (`ui-table.css` e
 * `resources/assets/scss/smz-tables.scss`) e por utilitários no template da tabela.
 *
 * O paginador da tabela é o `ui-paginator` do kit: os tokens `table.paginator.*` valem só para o paginador dentro da
 * tabela (o `ui-table.css` os repassa às variáveis `--smz-paginator-*` naquele escopo).
 */
export const TABLE_TOKENS = {
  background: color('{color.surface.1}', 'Fundo da tabela.'),
  color: color('{color.fg.default}', 'Texto da tabela.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte da tabela.'),
  caption: {
    paddingX: dimension('1rem', 'Padding horizontal do caption (faixa do título e das ações) e do rodapé de resumo da tabela.'),
    paddingY: dimension('0.75rem', 'Padding vertical do caption e do rodapé de resumo da tabela.'),
    fontSize: dimension('{table.fontSize}', 'Tamanho de fonte do caption (título) e do rodapé de resumo da tabela.'),
    fontWeight: fontWeight('400', 'Peso de fonte do caption (título) e do rodapé de resumo da tabela.'),
    background: color('{color.surface.1}', 'Fundo do caption e do rodapé de resumo da tabela.'),
    color: color('{color.fg.default}', 'Texto do caption (título) e do rodapé de resumo da tabela.'),
    borderColor: color('{color.line.default}', 'Divisor entre o caption (ou o rodapé de resumo) e a tabela.'),
  },
  header: {
    paddingX: dimension('1rem', 'Padding horizontal da célula de cabeçalho e da célula de rodapé da tabela.'),
    paddingY: dimension('0.75rem', 'Padding vertical da célula de cabeçalho e da célula de rodapé da tabela.'),
    fontWeight: fontWeight('600', 'Peso da fonte da célula de cabeçalho e da célula de rodapé da tabela.'),
    background: color('{color.surface.1}', 'Fundo do cabeçalho da tabela.'),
    color: color('{color.fg.default}', 'Texto do cabeçalho da tabela.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo do cabeçalho da tabela.'),
    hover: {
      background: color('{color.surface.3}', 'Fundo do cabeçalho de coluna ordenável sob o ponteiro.'),
    },
    focus: {
      outlineColor: color('{color.focus}', 'Contorno de foco do cabeçalho de coluna ordenável.'),
    },
    sorted: {
      background: color(alpha('{color.primary.default}', 10), 'Fundo do cabeçalho da coluna que ordena a tabela.'),
      color: color('{color.primary.default}', 'Texto do cabeçalho da coluna que ordena a tabela.'),
    },
  },
  row: {
    background: color('{color.surface.1}', 'Fundo da linha da tabela.'),
    color: color('{color.fg.default}', 'Texto da linha da tabela.'),
    odd: {
      background: color('{table.row.background}', 'Fundo da linha ímpar da tabela listrada.'),
    },
    even: {
      background: color(alpha('{color.surface.3}', 50), 'Fundo da linha par da tabela listrada.'),
    },
    hover: {
      background: color('{color.surface.3}', 'Fundo da linha da tabela sob o ponteiro.'),
    },
    selected: {
      background: color(alpha('{color.primary.default}', 12), 'Fundo da linha selecionada da tabela.'),
      color: color('{color.fg.default}', 'Texto da linha selecionada da tabela.'),
    },
  },
  cell: {
    paddingX: dimension('1rem', 'Padding horizontal da célula da tabela.'),
    paddingY: dimension('0.75rem', 'Padding vertical da célula da tabela.'),
    borderColor: color('{color.line.default}', 'Divisor abaixo de cada linha da tabela.'),
  },
  footer: {
    fontWeight: fontWeight('700', 'Peso da fonte do valor da célula de rodapé (subtotal) da tabela.'),
    background: color('{color.surface.1}', 'Fundo do rodapé de colunas da tabela.'),
    color: color('{color.fg.default}', 'Texto do rodapé de colunas da tabela.'),
    borderColor: color('{color.line.default}', 'Divisor acima do rodapé de colunas da tabela.'),
  },
  gridlines: {
    borderColor: color('{color.line.default}', 'Linhas de grade da tabela (estilo com grade).'),
  },
  sm: {
    padding: dimension('0.5rem', 'Padding das células (cabeçalho, corpo e rodapé) da tabela pequena e extra pequena.'),
  },
  xs: {
    fontSize: dimension('0.8rem', 'Tamanho de fonte do caption, do cabeçalho, das células e dos rodapés da tabela extra pequena.'),
  },
  lg: {
    paddingX: dimension('1.25rem', 'Padding horizontal das células (cabeçalho, corpo e rodapé) da tabela grande.'),
    paddingY: dimension('1.1rem', 'Padding vertical das células (cabeçalho, corpo e rodapé) da tabela grande.'),
  },
  loading: {
    background: color(alpha('{color.surface.1}', 60), 'Véu sobre a tabela em carregamento.'),
    color: color('{color.primary.default}', 'Ícone de carregamento da tabela.'),
  },
  checkbox: {
    size: dimension('1.25rem', 'Lado da caixa de seleção de linha (checkbox e radio) da tabela.'),
    radius: dimension('0.3rem', 'Raio do checkbox de seleção de linha da tabela.'),
    background: color('{color.surface.1}', 'Fundo da caixa de seleção de linha desmarcada da tabela.'),
    borderColor: color('{color.line.strong}', 'Borda da caixa de seleção de linha desmarcada da tabela.'),
    icon: {
      fontSize: dimension('0.7rem', 'Tamanho do ícone do checkbox de seleção de linha da tabela.'),
    },
    checked: {
      background: color('{color.primary.default}', 'Fundo da caixa de seleção de linha marcada da tabela.'),
      borderColor: color('{color.primary.default}', 'Borda da caixa de seleção de linha marcada da tabela.'),
      color: color('{color.primary.contrast}', 'Ícone do checkbox e ponto do radio de seleção de linha marcados.'),
    },
    focus: {
      ringColor: color(alpha('{color.focus}', 45), 'Anel de foco da caixa de seleção de linha da tabela.'),
    },
    disabled: {
      opacity: number('{opacity.disabled}', 'Opacidade da caixa de seleção de linha não selecionável.'),
    },
  },
  radio: {
    radius: dimension('{radius.pill}', 'Raio do radio de seleção de linha da tabela.'),
    icon: {
      size: dimension('0.5rem', 'Diâmetro do ponto do radio de seleção de linha marcado.'),
    },
  },
  filter: {
    button: {
      size: dimension('2rem', 'Lado dos botões de filtro de coluna (abrir e limpar) da tabela.'),
      radius: dimension('{radius.pill}', 'Raio dos botões de filtro de coluna da tabela.'),
      color: color('{color.fg.muted}', 'Ícone dos botões de filtro de coluna da tabela.'),
      hover: {
        background: color('{color.surface.3}', 'Fundo do botão de filtro de coluna sob o ponteiro.'),
        color: color('{color.fg.default}', 'Ícone do botão de filtro de coluna sob o ponteiro.'),
      },
    },
    panel: {
      minWidth: dimension('14rem', 'Largura mínima do painel de filtro de coluna da tabela.'),
      padding: dimension('0.5rem', 'Padding do painel de filtro de coluna da tabela.'),
      radius: dimension('{radius.overlay}', 'Raio do painel de filtro de coluna da tabela.'),
      fontSize: dimension('{text.md}', 'Tamanho de fonte do painel de filtro de coluna da tabela.'),
      background: color('{color.surface.2}', 'Fundo do painel de filtro de coluna da tabela.'),
      color: color('{color.fg.default}', 'Texto do painel de filtro de coluna da tabela.'),
      borderColor: color('{color.line.default}', 'Borda do painel de filtro de coluna e divisor acima dos seus botões.'),
      shadow: shadow('{shadow.overlay}', 'Sombra do painel de filtro de coluna da tabela.'),
    },
  },
  paginator: {
    background: color('transparent', 'Fundo do paginador da tabela. Transparente por padrão: mostra o fundo atrás da tabela.'),
    borderColor: color('{color.line.default}', 'Cor da linha sob o paginador da tabela (aparece com `table.paginator.borderWidth`).'),
    borderWidth: dimension('0', 'Espessura da linha sob o paginador da tabela. Sem linha por padrão.'),
    paddingX: dimension('0', 'Padding horizontal do paginador da tabela.'),
    paddingY: dimension('0.5rem', 'Padding vertical do paginador da tabela.'),
    color: color('{color.fg.default}', 'Texto do paginador da tabela.'),
    page: {
      current: {
        background: color(alpha('{color.primary.default}', 10), 'Fundo do botão da página atual no paginador da tabela.'),
        color: color('{color.primary.default}', 'Texto do botão da página atual no paginador da tabela.'),
        fontWeight: fontWeight('500', 'Peso da fonte do botão da página atual no paginador da tabela.'),
      },
    },
  },
  rowMenu: {
    height: dimension('{button.sm.height}', 'Altura do botão "…" do menu de linha nos tamanhos `small` e `extra-small` da tabela.'),
    color: color('{color.fg.default}', 'Ícone do botão "…" do menu de linha nos tamanhos `small` e `extra-small` da tabela.'),
  },
  newTag: {
    radius: dimension('0.25rem', 'Raio da etiqueta de item novo na coluna de expansão da tabela.'),
    background: color('#22d3ee', 'Fundo da etiqueta de item novo na coluna de expansão da tabela.'),
    color: color('#ffffff', 'Texto da etiqueta de item novo na coluna de expansão da tabela.'),
  },
} satisfies SmzTokenGroup;
