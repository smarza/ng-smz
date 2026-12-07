import { SmzTokenGroup, token } from '../token.models';
import { color, dimension, duration, fontWeight, shadow } from './helpers';

/**
 * Tokens dos diálogos do `@ngx-smz/core` (`smz-dynamicDialog`, aberto pelo `SmzDialogsService`), do painel ancorado
 * dos guias (`showAsLinkedOverlayPanel`) e do rodapé de guia.
 *
 * As partes que são a mesma coisa do `ui-dialog` do kit apontam para o token `dialog.*`: trocar o do kit troca os dois.
 */
export const DYNAMIC_DIALOG_TOKENS = {
  background: color('{dialog.background}', 'Fundo do diálogo do core.'),
  color: color('{dialog.color}', 'Texto do diálogo do core.'),
  borderColor: color('{dialog.borderColor}', 'Borda do diálogo do core.'),
  radius: dimension('{dialog.radius}', 'Raio do diálogo do core.'),
  shadow: shadow('{dialog.shadow}', 'Sombra do diálogo do core.'),
  fontSize: dimension('{text.md}', 'Tamanho de fonte base do diálogo do core.'),
  mask: {
    background: color('rgb(0 0 0 / 0.4)', 'Fundo da máscara atrás do diálogo modal do core.'),
  },
  header: {
    padding: token(
      'dimension',
      '1.25rem 1.25rem 0',
      'Padding do cabeçalho do diálogo do core, todos os lados (base 0 por padrão: o espaço vem do conteúdo). Definido pelo ' +
        'app (tema, tema por escopo ou `setVariable`), vence `behaviors.contentPadding`, que sem ele dá o topo e as laterais ' +
        'do cabeçalho. A variável só existe quando o app a define; o padrão convertido por `base.rootFontSize` e ' +
        '`base.scale` fica em `--smz-dynamic-dialog-header-padding-default`.',
      { $appDefinedOnly: true },
    ),
    gap: dimension('0.5rem', 'Espaço entre o título e as ações do cabeçalho do diálogo do core.'),
    background: color('{dialog.header.background}', 'Fundo do cabeçalho do diálogo do core.'),
    color: color('{dynamicDialog.color}', 'Texto (título) do cabeçalho do diálogo do core. Segue `dynamicDialog.color`; para um cabeçalho escuro, defina este token junto com `dynamicDialog.header.background`.'),
  },
  title: {
    fontSize: dimension('1.25rem', 'Tamanho de fonte do título do diálogo do core.'),
    fontWeight: fontWeight('600', 'Peso da fonte do título do diálogo do core.'),
  },
  action: {
    size: dimension('2rem', 'Largura e altura dos botões do cabeçalho do diálogo do core (minimizar, maximizar, fechar).'),
    radius: dimension('{dialog.action.radius}', 'Raio dos botões do cabeçalho do diálogo do core.'),
    borderColor: color('{color.line.default}', 'Cor da borda dos botões do cabeçalho do diálogo do core (aparece com `dynamicDialog.action.borderWidth`).'),
    borderWidth: dimension('0', 'Espessura da borda dos botões do cabeçalho do diálogo do core (fechar, maximizar, minimizar). Sem borda por padrão.'),
    color: color('{dialog.action.color}', 'Ícone dos botões do cabeçalho do diálogo do core.'),
    duration: duration('{dialog.action.duration}', 'Duração da transição de cor dos botões do cabeçalho do diálogo do core.'),
    hover: {
      background: color('{dialog.action.hover.background}', 'Fundo dos botões do cabeçalho do diálogo do core sob o ponteiro.'),
      color: color('{color.fg.default}', 'Ícone dos botões do cabeçalho do diálogo do core sob o ponteiro. Não segue `dialog.action.hover.color`: num cabeçalho escuro, defina este token também.'),
    },
    focus: {
      outlineColor: color('{dialog.action.focus.ringColor}', 'Contorno de foco dos botões do cabeçalho do diálogo do core.'),
    },
  },
  content: {
    padding: dimension('1.25rem', 'Padding lateral e inferior da área de conteúdo do diálogo do core.'),
  },
  footer: {
    padding: token(
      'dimension',
      '1.25rem',
      'Padding lateral e inferior do rodapé do diálogo do core (o topo é 0). Um valor só (`1rem`): a forma abreviada ' +
        '(`0.75rem 1rem`) invalida o padding do rodapé. Definido pelo app (tema, tema por escopo ou `setVariable`), vence ' +
        '`behaviors.contentPadding`, que sem ele dá as laterais e a base do rodapé. A variável só existe quando o app a ' +
        'define; o padrão convertido por `base.rootFontSize` e `base.scale` fica em `--smz-dynamic-dialog-footer-padding-default`.',
      { $appDefinedOnly: true },
    ),
    gap: dimension('{dialog.footer.gap}', 'Espaço entre os botões do rodapé do diálogo do core.'),
  },
  overlayPanel: {
    shadow: shadow('0 1px 3px rgb(0 0 0 / 30%)', 'Sombra do painel ancorado.'),
    offset: dimension('10px', 'Distância entre o painel ancorado e o elemento alvo.'),
  },
  guide: {
    step: {
      background: color('{color.surface.0}', 'Fundo do marcador de passo do rodapé de guia.'),
      active: {
        background: color('{color.primary.default}', 'Fundo do marcador do passo atual do rodapé de guia.'),
      },
    },
  },
  formScale: {
    fontSize: token(
      'dimension', '1rem',
      'Tamanho de fonte base dos formulários do core. O preset do app (`globalStyleScale`, em rem) sobrescreve em runtime.',
      { $cssVar: '--smz-form-global-scale' },
    ),
  },
} satisfies SmzTokenGroup;
