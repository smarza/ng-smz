import { SmzTokenGroup } from '../token.models';
import { alpha, color, dimension, fontWeight, number, shadow } from './helpers';

/**
 * Tokens do editor de tema do `@ngx-smz/core` (`smz-theme-editor`): painel ancorado à direita do app (ou folha
 * inferior em tela estreita), cabeçalho com o estado do rascunho e o botão que o abre na topbar.
 * O conteúdo de cada aba usa os componentes do kit e os semânticos; aqui fica o que é próprio da casca do editor.
 */
export const THEME_EDITOR_TOKENS = {
  zIndex: number('900', 'Camada (z-index) do painel do editor de tema, abaixo dos overlays do kit.'),
  width: dimension('26.875rem', 'Largura do painel do editor de tema ancorado à direita.'),
  background: color('{color.surface.1}', 'Fundo do painel do editor de tema.'),
  color: color('{color.fg.default}', 'Texto do painel do editor de tema.'),
  borderColor: color('{color.line.strong}', 'Borda entre o painel do editor de tema e o app.'),
  sheet: {
    height: dimension('66vh', 'Altura do painel do editor de tema quando vira folha inferior (tela estreita).'),
    shadow: shadow('{shadow.overlay}', 'Sombra do painel do editor de tema como folha inferior, sobre o app.'),
  },
  header: {
    paddingX: dimension('0.875rem', 'Espaço horizontal interno do cabeçalho do editor de tema.'),
    paddingY: dimension('0.625rem', 'Espaço vertical interno do cabeçalho do editor de tema.'),
    gap: dimension('0.375rem', 'Espaço entre o título, o estado do rascunho e as ações do cabeçalho do editor de tema.'),
    borderColor: color('{color.line.default}', 'Linha sob o cabeçalho do editor de tema.'),
  },
  title: {
    fontSize: dimension('{text.lg}', 'Tamanho da fonte do título do editor de tema.'),
    fontWeight: fontWeight('600', 'Peso da fonte do título do editor de tema.'),
  },
  status: {
    gap: dimension('0.375rem', 'Espaço entre o marcador e o texto do estado do rascunho.'),
    fontSize: dimension('{text.xs}', 'Tamanho da fonte do estado do rascunho no cabeçalho do editor de tema.'),
    fontWeight: fontWeight('500', 'Peso da fonte do estado do rascunho.'),
    color: color('{color.fg.muted}', 'Texto do estado do rascunho.'),
  },
  statusDot: {
    size: dimension('0.5rem', 'Diâmetro do marcador do estado do rascunho.'),
    radius: dimension('{radius.pill}', 'Raio do marcador do estado do rascunho.'),
    background: color('{color.fg.subtle}', 'Marcador do estado do rascunho quando não há alterações.'),
    draft: {
      background: color('{color.warning.default}', 'Marcador do estado do rascunho com alterações ainda não gravadas no arquivo de tema.'),
    },
    saved: {
      background: color('{color.success.default}', 'Marcador do estado do rascunho quando as alterações já foram gravadas no arquivo de tema.'),
    },
  },
  body: {
    paddingX: dimension('0.875rem', 'Espaço horizontal interno do corpo (aba ativa) do editor de tema.'),
    paddingY: dimension('0.75rem', 'Espaço vertical interno do corpo do editor de tema.'),
    gap: dimension('0.75rem', 'Espaço entre os blocos do corpo do editor de tema.'),
  },
  launcherBadge: {
    background: color('{color.warning.default}', 'Fundo do selo DEV do botão que abre o editor de tema.'),
    color: color('{color.warning.contrast}', 'Texto do selo DEV do botão que abre o editor de tema.'),
    fontSize: dimension('0.5625rem', 'Tamanho da fonte do selo DEV do botão que abre o editor de tema.'),
    fontWeight: fontWeight('700', 'Peso da fonte do selo DEV do botão que abre o editor de tema.'),
    radius: dimension('{radius.pill}', 'Raio do selo DEV do botão que abre o editor de tema.'),
    paddingX: dimension('0.25rem', 'Espaço horizontal interno do selo DEV do botão que abre o editor de tema.'),
  },
  // Tab "Tokens": token tree, search and per-type controls.
  tree: {
    layer: {
      borderColor: color('{color.line.default}', 'Borda do bloco de cada camada (primitivos, semânticos, componentes) na árvore de tokens do editor de tema.'),
      radius: dimension('{radius.control}', 'Raio do bloco de cada camada na árvore de tokens do editor de tema.'),
      fontWeight: fontWeight('600', 'Peso da fonte do nome da camada na árvore de tokens do editor de tema.'),
    },
    node: {
      radius: dimension('0.375rem', 'Raio do cabeçalho de grupo e da linha de token na árvore do editor de tema.'),
      hover: {
        background: color('{color.surface.3}', 'Fundo do cabeçalho de grupo sob o ponteiro na árvore de tokens do editor de tema.'),
      },
    },
    branch: {
      borderColor: color('{color.line.default}', 'Linha-guia à esquerda dos filhos de um grupo aberto na árvore de tokens do editor de tema.'),
    },
    count: {
      background: color('{color.surface.3}', 'Fundo do contador de tokens de um grupo na árvore do editor de tema.'),
      color: color('{color.fg.muted}', 'Texto do contador de tokens de um grupo na árvore do editor de tema.'),
      radius: dimension('0.5rem', 'Raio do contador de tokens de um grupo na árvore do editor de tema.'),
    },
    changed: {
      color: color('{color.warning.active}', 'Texto do aviso "N alterados" de um grupo na árvore de tokens do editor de tema.'),
      fontWeight: fontWeight('600', 'Peso da fonte do aviso "N alterados" de um grupo na árvore de tokens do editor de tema.'),
    },
    row: {
      hover: {
        background: color('{color.surface.3}', 'Fundo da linha de token sob o ponteiro na árvore do editor de tema.'),
      },
      selected: {
        background: color(alpha('{color.primary.default}', 9), 'Fundo da linha do token selecionado (controle aberto) na árvore do editor de tema.'),
      },
    },
    marker: {
      size: dimension('0.5rem', 'Diâmetro do marcador de token alterado na árvore do editor de tema.'),
      radius: dimension('{radius.pill}', 'Raio do marcador de token alterado na árvore do editor de tema.'),
      background: color('{color.warning.default}', 'Cor do marcador de token alterado na árvore do editor de tema.'),
    },
  },
  search: {
    mark: {
      background: color(alpha('{color.warning.default}', 45), 'Realce do trecho que casou com a busca de tokens do editor de tema.'),
      radius: dimension('0.125rem', 'Raio do realce do trecho que casou com a busca de tokens do editor de tema.'),
    },
    summary: {
      fontWeight: fontWeight('600', 'Peso da fonte do resumo dos resultados da busca de tokens do editor de tema.'),
    },
  },
  control: {
    background: color('{color.surface.0}', 'Fundo do cartão de edição do token selecionado no editor de tema.'),
    borderColor: color('{color.line.strong}', 'Borda do cartão de edição do token selecionado no editor de tema.'),
    radius: dimension('{radius.control}', 'Raio do cartão de edição do token selecionado no editor de tema.'),
    padding: dimension('0.75rem', 'Espaço interno do cartão de edição do token selecionado no editor de tema.'),
    gap: dimension('0.625rem', 'Espaço entre os blocos do cartão de edição do token selecionado no editor de tema.'),
    path: {
      fontWeight: fontWeight('600', 'Peso da fonte do caminho do token no cartão de edição do editor de tema.'),
    },
    preview: {
      background: color('{color.surface.1}', 'Fundo da amostra (raio, borda, sombra, tipografia) nos controles do editor de tema.'),
      borderColor: color('{color.line.default}', 'Borda da amostra de sombra e de tipografia nos controles do editor de tema.'),
      radius: dimension('{radius.control}', 'Raio da amostra de sombra e de tipografia nos controles do editor de tema.'),
      accent: {
        borderColor: color('{color.primary.default}', 'Borda da amostra de raio e de largura de borda nos controles do editor de tema.'),
      },
    },
    track: {
      background: color('{color.surface.3}', 'Trilho da amostra de duração nos controles do editor de tema.'),
      radius: dimension('{radius.pill}', 'Raio do trilho e do marcador da amostra de duração nos controles do editor de tema.'),
    },
    thumb: {
      background: color('{color.primary.default}', 'Marcador que percorre o trilho da amostra de duração nos controles do editor de tema.'),
    },
  },
  swatch: {
    size: dimension('1.125rem', 'Lado da amostra de valor na linha de token do editor de tema.'),
    radius: dimension('0.25rem', 'Raio da amostra de valor na linha de token do editor de tema.'),
    borderColor: color('{color.line.strong}', 'Borda da amostra de valor na linha de token e da amostra grande de cor do editor de tema.'),
    large: {
      height: dimension('2.75rem', 'Altura da amostra grande de cor no controle de cor do editor de tema.'),
      radius: dimension('{radius.control}', 'Raio da amostra grande de cor no controle de cor do editor de tema.'),
    },
  },
  // Toolbar, inspector, contrast checker and palette generator.
  toolbar: {
    background: color('{color.surface.0}', 'Fundo da barra de modo, densidade, escala e prévia do editor de tema.'),
    borderColor: color('{color.line.default}', 'Linha sob a barra de modo, densidade, escala e prévia do editor de tema.'),
    paddingX: dimension('0.875rem', 'Espaço horizontal interno da barra do editor de tema.'),
    paddingY: dimension('0.5rem', 'Espaço vertical interno da barra do editor de tema.'),
    gap: dimension('0.75rem', 'Espaço entre os controles da barra do editor de tema.'),
  },
  inspector: {
    row: {
      paddingX: dimension('0.5rem', 'Espaço horizontal interno da linha de token no inspetor do editor de tema.'),
      paddingY: dimension('0.25rem', 'Espaço vertical interno da linha de token no inspetor do editor de tema.'),
      gap: dimension('0.5rem', 'Espaço entre a amostra, o nome e o valor da linha de token no inspetor.'),
      radius: dimension('{radius.control}', 'Raio da linha de token no inspetor do editor de tema.'),
      hover: {
        background: color('{color.surface.3}', 'Fundo da linha de token do inspetor sob o ponteiro.'),
      },
    },
    swatch: {
      size: dimension('1rem', 'Lado da amostra de cor da linha de token no inspetor.'),
      radius: dimension('0.25rem', 'Raio da amostra de cor da linha de token no inspetor.'),
      borderColor: color('{color.line.strong}', 'Borda da amostra de cor da linha de token no inspetor.'),
    },
    highlight: {
      borderColor: color('{color.focus}', 'Contorno do elemento do app apontado ou selecionado pelo inspetor do editor de tema.'),
      borderWidth: dimension('2px', 'Espessura do contorno do elemento apontado ou selecionado pelo inspetor.'),
    },
  },
  contrast: {
    pair: {
      padding: dimension('0.5rem', 'Espaço interno do cartão de um par de texto e fundo no verificador de contraste.'),
      gap: dimension('0.625rem', 'Espaço entre a amostra, os tokens e as razões de um par no verificador de contraste.'),
      radius: dimension('{radius.control}', 'Raio do cartão de um par no verificador de contraste.'),
      borderColor: color('{color.line.default}', 'Borda do cartão de um par que passa em AA no verificador de contraste.'),
      fail: {
        borderColor: color('{color.danger.default}', 'Borda do cartão de um par abaixo de AA no modo em edição.'),
      },
    },
    sample: {
      width: dimension('3.25rem', 'Largura da amostra "Aa" de um par no verificador de contraste.'),
      height: dimension('2.5rem', 'Altura da amostra "Aa" de um par no verificador de contraste.'),
      radius: dimension('0.375rem', 'Raio da amostra "Aa" de um par no verificador de contraste.'),
      borderColor: color('{color.line.strong}', 'Borda da amostra "Aa" de um par no verificador de contraste.'),
      fontWeight: fontWeight('600', 'Peso da fonte da amostra "Aa" de um par no verificador de contraste.'),
    },
  },
  palette: {
    shades: {
      radius: dimension('{radius.control}', 'Raio da faixa com os 11 tons no gerador de paleta.'),
      borderColor: color('{color.line.strong}', 'Borda da faixa com os 11 tons no gerador de paleta.'),
    },
    shade: {
      height: dimension('3.875rem', 'Altura de cada tom da faixa no gerador de paleta.'),
      fontSize: dimension('0.5625rem', 'Tamanho da fonte do número e do contraste de cada tom no gerador de paleta.'),
      label: {
        fontSize: dimension('0.5rem', 'Tamanho da fonte do papel (default, hover, active, base) marcado sobre um tom.'),
        fontWeight: fontWeight('700', 'Peso da fonte do papel marcado sobre um tom no gerador de paleta.'),
      },
    },
  },
} satisfies SmzTokenGroup;
