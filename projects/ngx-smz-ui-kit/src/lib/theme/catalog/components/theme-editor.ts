import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight, number, shadow } from './helpers';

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
} satisfies SmzTokenGroup;
