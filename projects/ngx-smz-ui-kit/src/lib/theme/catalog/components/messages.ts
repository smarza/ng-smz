import { SmzTokenGroup, token } from '../token.models';
import { SeverityName, alpha, bySeverity, color, dimension, fontWeight, number } from './helpers';

/**
 * Padrões de cada severidade de `smz-tag-message`: fundo suave e texto na cor pressionada da severidade.
 * Onde o valor é o mesmo da mensagem do kit (`ui-message`), o padrão é o token dela.
 */
const TAG_TONE: Record<SeverityName, { background: string; color: string }> = {
  primary: { background: alpha('{color.primary.default}', 12), color: '{message.primary.color}' },
  secondary: { background: '{message.secondary.background}', color: '{message.secondary.color}' },
  danger: { background: alpha('{color.danger.default}', 12), color: '{color.danger.active}' },
  success: { background: alpha('{color.success.default}', 12), color: '{color.success.active}' },
  warning: { background: alpha('{color.warning.default}', 16), color: '{color.warning.active}' },
};

/**
 * Tokens do módulo `smz-messages` do `@ngx-smz/core`.
 *
 * `tag`: `smz-tag-message` (mensagem em linha). As severidades `info` (e a ausência de classe), `warn`/`warning`,
 * `error`/`danger` e `secondary`/`contrast` do componente usam `primary`, `warning`, `danger` e `secondary`.
 * `block`: `smz-icon-message` (bloco com ícone, título e comentário, sem severidade).
 */
export const MESSAGES_TOKENS = {
  tag: {
    gap: dimension('{message.gap}', 'Espaço entre o ícone e o texto da mensagem em linha.'),
    paddingX: dimension('{message.paddingX}', 'Padding horizontal da mensagem em linha.'),
    paddingY: dimension('{message.paddingY}', 'Padding vertical da mensagem em linha.'),
    radius: dimension('{message.radius}', 'Raio da mensagem em linha.'),
    fontSize: dimension('{message.fontSize}', 'Tamanho de fonte da mensagem em linha.'),
    ...bySeverity((name, label) => ({
      background: color(TAG_TONE[name].background, `Fundo da mensagem em linha ${label}.`),
      color: color(TAG_TONE[name].color, `Texto e ícone da mensagem em linha ${label}.`),
    })),
  },
  block: {
    background: color('#F8F8F9', 'Fundo do bloco de mensagem com ícone.'),
    color: color('rgba(0, 0, 0, 0.87)', 'Texto e ícone do bloco de mensagem com ícone.'),
    borderColor: color('rgba(34, 36, 38, 0.22)', 'Contorno do bloco de mensagem com ícone.'),
    radius: dimension('0.28571429rem', 'Raio do bloco de mensagem com ícone.'),
    paddingX: dimension('1.5em', 'Padding horizontal do bloco de mensagem com ícone.'),
    paddingY: dimension('1em', 'Padding vertical do bloco de mensagem com ícone.'),
    fontSize: dimension('1em', 'Tamanho de fonte do bloco de mensagem com ícone.'),
    lineHeight: dimension('1.4285em', 'Altura de linha do bloco de mensagem com ícone.'),
    header: {
      fontSize: dimension('1.14285714em', 'Tamanho de fonte do título do bloco de mensagem com ícone.'),
      fontWeight: fontWeight('700', 'Peso da fonte do título do bloco de mensagem com ícone.'),
      fontFamily: token('fontFamily', '\'Lato\', \'Helvetica Neue\', Arial, Helvetica, sans-serif', 'Família de fonte do título do bloco de mensagem com ícone.'),
    },
    text: {
      opacity: number('0.85', 'Opacidade do comentário do bloco de mensagem com ícone.'),
    },
    icon: {
      fontSize: dimension('3em', 'Tamanho do ícone do bloco de mensagem com ícone.'),
      opacity: number('0.8', 'Opacidade do ícone do bloco de mensagem com ícone.'),
      margin: dimension('0.6em', 'Espaço entre o ícone e o conteúdo do bloco de mensagem com ícone.'),
    },
  },
} satisfies SmzTokenGroup;
