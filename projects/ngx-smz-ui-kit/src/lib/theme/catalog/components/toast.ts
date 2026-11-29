import { SmzTokenGroup } from '../token.models';
import { SeverityName, alpha, bySeverity, color, dimension, duration, fontWeight, number, shadow } from './helpers';

/** Semânticos de cada severidade do toast. A secundária usa o texto secundário, não uma cor de destaque. */
const TONE: Record<SeverityName, { borderColor: string; background: string; color: string; actionBorderColor: string; actionHover: string }> = {
  primary: {
    borderColor: alpha('{color.primary.default}', 40),
    background: '{color.primary.default}',
    color: '{color.primary.contrast}',
    actionBorderColor: alpha('{color.primary.default}', 50),
    actionHover: alpha('{color.primary.default}', 15),
  },
  secondary: {
    borderColor: '{color.line.strong}',
    background: '{color.fg.muted}',
    color: '{color.surface.1}',
    actionBorderColor: '{color.line.strong}',
    actionHover: alpha('{color.fg.muted}', 15),
  },
  danger: {
    borderColor: alpha('{color.danger.default}', 40),
    background: '{color.danger.default}',
    color: '{color.danger.contrast}',
    actionBorderColor: alpha('{color.danger.default}', 50),
    actionHover: alpha('{color.danger.default}', 15),
  },
  success: {
    borderColor: alpha('{color.success.default}', 40),
    background: '{color.success.default}',
    color: '{color.success.contrast}',
    actionBorderColor: alpha('{color.success.default}', 50),
    actionHover: alpha('{color.success.default}', 15),
  },
  warning: {
    borderColor: alpha('{color.warning.default}', 50),
    background: '{color.warning.default}',
    color: '{color.warning.contrast}',
    actionBorderColor: alpha('{color.warning.default}', 60),
    actionHover: alpha('{color.warning.default}', 15),
  },
};

/** Fundo opaco do toast: a superfície elevada com `percent`% da cor da severidade por cima (contraste AA do texto em qualquer tema). */
const tinted = (reference: string, percent: number): string => `color-mix(in srgb, ${reference} ${percent}%, {color.surface.2})`;

/** Tokens de `ui-toast`. Fica fora daqui a trilha da barra de progresso, que continua nos utilitários semânticos. */
export const TOAST_TOKENS = {
  width: dimension('24rem', 'Largura da pilha de toasts.'),
  maxWidth: dimension('95vw', 'Largura máxima da pilha de toasts.'),
  zIndex: number('2000', 'Ordem de empilhamento da pilha de toasts dentro da camada superior.'),
  focus: {
    ringColor: color('{color.focus}', 'Anel de foco dos botões de ação e de fechar do toast.'),
  },
  slot: {
    padding: dimension('0.5rem', 'Espaço entre um toast e o seguinte na pilha.'),
  },
  card: {
    gap: dimension('0.75rem', 'Espaço entre o ícone, o texto e o botão fechar do toast.'),
    radius: dimension('{radius.overlay}', 'Raio do toast.'),
    paddingX: dimension('0.75rem', 'Padding do toast no lado do botão fechar.'),
    paddingY: dimension('0.75rem', 'Padding vertical do toast.'),
    color: color('{color.fg.default}', 'Texto do título do toast e do detalhe sem título.'),
    shadow: shadow('0 12px 32px -8px rgb(0 0 0 / 0.28), 0 2px 8px rgb(0 0 0 / 0.08)', 'Sombra do toast.'),
    start: {
      paddingX: dimension('0.875rem', 'Padding do toast no lado do ícone.'),
    },
  },
  icon: {
    size: dimension('30px', 'Largura e altura do círculo do ícone e da área do indicador de carregamento do toast.'),
    radius: dimension('{radius.pill}', 'Raio do círculo do ícone do toast.'),
    fontSize: dimension('14px', 'Tamanho do ícone próprio (`icon`) do toast.'),
  },
  spinner: {
    size: dimension('22px', 'Largura e altura do indicador de carregamento do toast.'),
    color: color('{color.fg.muted}', 'Cor do indicador de carregamento do toast.'),
  },
  summary: {
    gap: dimension('0.5rem', 'Espaço entre o título e o contador do toast.'),
    fontSize: dimension('{text.md}', 'Tamanho de fonte do título do toast.'),
    fontWeight: fontWeight('600', 'Peso da fonte do título do toast.'),
  },
  detail: {
    fontSize: dimension('{text.sm}', 'Tamanho de fonte do detalhe do toast.'),
    color: color('{color.fg.muted}', 'Texto do detalhe do toast abaixo do título.'),
  },
  count: {
    radius: dimension('{radius.pill}', 'Raio do contador de mensagens repetidas do toast.'),
    paddingX: dimension('7px', 'Padding horizontal do contador de mensagens repetidas do toast.'),
    fontSize: dimension('11px', 'Tamanho de fonte do contador de mensagens repetidas do toast.'),
    fontWeight: fontWeight('500', 'Peso da fonte do contador de mensagens repetidas do toast.'),
    lineHeight: dimension('18px', 'Altura de linha do contador de mensagens repetidas do toast.'),
  },
  action: {
    radius: dimension('{radius.control}', 'Raio do botão de ação do toast.'),
    paddingX: dimension('0.625rem', 'Padding horizontal do botão de ação do toast.'),
    paddingY: dimension('0.125rem', 'Padding vertical do botão de ação do toast.'),
    fontSize: dimension('{text.sm}', 'Tamanho de fonte do botão de ação do toast.'),
    fontWeight: fontWeight('600', 'Peso da fonte do botão de ação do toast.'),
    color: color('{color.fg.default}', 'Texto do botão de ação do toast.'),
    duration: duration('{duration.default}', 'Duração da transição de cor do botão de ação do toast.'),
  },
  close: {
    size: dimension('26px', 'Largura e altura do botão fechar do toast.'),
    radius: dimension('{radius.pill}', 'Raio do botão fechar do toast.'),
    color: color('{color.fg.muted}', 'Ícone do botão fechar do toast.'),
    duration: duration('{duration.default}', 'Duração da transição de cor do botão fechar do toast.'),
    hover: {
      background: color(alpha('{color.fg.default}', 10), 'Fundo do botão fechar do toast sob o ponteiro.'),
      color: color('{color.fg.default}', 'Ícone do botão fechar do toast sob o ponteiro.'),
    },
  },
  ...bySeverity((name, label) => ({
    background: color(tinted(TONE[name].background, name === 'warning' ? 9 : 7), `Fundo do toast ${label}: a superfície com uma tinta leve da severidade.`),
    borderColor: color(TONE[name].borderColor, `Borda do toast ${label}.`),
    solid: {
      background: color(TONE[name].background, `Fundo do círculo do ícone, do contador e da barra de progresso do toast ${label}.`),
      color: color(TONE[name].color, `Ícone e texto do contador do toast ${label}.`),
    },
    action: {
      borderColor: color(TONE[name].actionBorderColor, `Borda do botão de ação do toast ${label}.`),
      hover: {
        background: color(TONE[name].actionHover, `Fundo do botão de ação do toast ${label} sob o ponteiro.`),
      },
    },
  })),
} satisfies SmzTokenGroup;
