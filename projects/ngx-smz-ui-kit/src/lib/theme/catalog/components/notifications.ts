import { SmzTokenGroup } from '../token.models';
import { color, dimension, fontWeight } from './helpers';

/**
 * Tokens do módulo `smz-notifications` do `@ngx-smz/core`: o sino (`smz-ui-notifications`), a lista
 * (`smz-notifications-list`) e cada notificação (`smz-notification-item`).
 */
export const NOTIFICATIONS_TOKENS = {
  bell: {
    color: color('{color.fg.muted}', 'Cor do sino de notificações.'),
    fontSize: dimension('1.6rem', 'Tamanho do sino de notificações.'),
    lineHeight: dimension('1.6rem', 'Altura de linha do sino de notificações.'),
  },
  title: {
    fontSize: dimension('1.2rem', 'Tamanho de fonte do título da lista de notificações.'),
  },
  action: {
    color: color('#6b7280', 'Cor dos ícones de ação (arquivar, navegar, excluir) de uma notificação sob o ponteiro.'),
  },
  item: {
    height: dimension('90px', 'Altura mínima de uma notificação.'),
    title: {
      fontWeight: fontWeight('500', 'Peso da fonte do título de uma notificação já vista.'),
      unread: {
        fontWeight: fontWeight('800', 'Peso da fonte do título de uma notificação nova ou apenas notificada.'),
      },
    },
    tag: {
      radius: dimension('0.25rem', 'Raio da etiqueta "NOVO" da notificação.'),
      background: color('#3b82f6', 'Fundo da etiqueta "NOVO" da notificação.'),
      color: color('#ffffff', 'Texto da etiqueta "NOVO" da notificação.'),
      paddingX: dimension('0.25rem', 'Padding horizontal da etiqueta "NOVO" da notificação.'),
      paddingY: dimension('0.125rem', 'Padding vertical da etiqueta "NOVO" da notificação.'),
      fontSize: dimension('{text.xs}', 'Tamanho de fonte da etiqueta "NOVO" da notificação.'),
      lineHeight: dimension('1rem', 'Altura de linha da etiqueta "NOVO" da notificação.'),
    },
    body: {
      fontSize: dimension('{text.md}', 'Tamanho de fonte do corpo da notificação.'),
      lineHeight: dimension('1.25rem', 'Altura de linha do corpo da notificação.'),
      unread: {
        fontWeight: fontWeight('700', 'Peso da fonte do corpo de uma notificação nova ou apenas notificada.'),
      },
    },
    date: {
      fontSize: dimension('{text.xs}', 'Tamanho de fonte da data da notificação.'),
      lineHeight: dimension('1rem', 'Altura de linha da data da notificação.'),
    },
    indicator: {
      width: dimension('5px', 'Largura da faixa lateral que marca o tipo da notificação.'),
      success: {
        color: color('#689F38', 'Faixa lateral da notificação de sucesso.'),
      },
      info: {
        color: color('#2196F3', 'Faixa lateral da notificação informativa.'),
      },
      warning: {
        color: color('#FBC02D', 'Faixa lateral da notificação de alerta.'),
      },
      danger: {
        color: color('#D32F2F', 'Faixa lateral da notificação de perigo.'),
      },
      help: {
        color: color('#9C27B0', 'Faixa lateral da notificação de ajuda.'),
      },
    },
  },
} satisfies SmzTokenGroup;
