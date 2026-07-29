import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import {
  NotificationData,
  NotificationDeleteRequest,
  NotificationStatus,
  NotificationType,
  NotificationUpdateRequest,
} from '@ngx-smz/core';
import { NOTIFICATIONS_DEMO_ENDPOINT } from './notifications-demo.config';

function createNotification(partial: Omit<NotificationData, 'searchData'> & { searchData?: string }): NotificationData {
  const searchData =
    partial.searchData ??
    `${partial.category} ${partial.title} ${partial.body}`.toLowerCase();

  return {
    ...partial,
    searchData,
  };
}

let notificationsStore: NotificationData[] = [
  createNotification({
    id: 'notif-1',
    category: 'Sistema',
    title: 'Bem-vindo ao demo de Notifications',
    body: 'Clique no sino do header para abrir a caixa de entrada.',
    date: new Date(Date.now() - 1000 * 60 * 15),
    status: NotificationStatus.NEW,
    type: NotificationType.INFO,
    link: '',
    route: '/notifications',
  }),
  createNotification({
    id: 'notif-2',
    category: 'Alertas',
    title: 'Atenção: peer do PrimeNG',
    body: 'Use primeng@^21 em apps Angular 21 para evitar ERESOLVE com a major 22.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 3),
    status: NotificationStatus.NEW,
    type: NotificationType.WARNING,
    link: 'https://primeng.org',
    route: '',
  }),
  createNotification({
    id: 'notif-3',
    category: 'Sucesso',
    title: 'Build concluído',
    body: 'O pacote @ngx-smz/core foi gerado com sucesso.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 26),
    status: NotificationStatus.VIEWED,
    type: NotificationType.SUCCESS,
    link: '',
    route: '',
  }),
  createNotification({
    id: 'notif-4',
    category: 'Erros',
    title: 'Falha temporária na API',
    body: 'Uma chamada retornou 503. O sistema tentará novamente.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 48),
    status: NotificationStatus.NOTIFIED,
    type: NotificationType.DANGER,
    link: '',
    route: '/faqs',
  }),
  createNotification({
    id: 'notif-5',
    category: 'Ajuda',
    title: 'Dica: arquivar em lote',
    body: 'Selecione várias notificações e use o menu de ações em lote.',
    date: new Date(Date.now() - 1000 * 60 * 10),
    status: NotificationStatus.NEW,
    type: NotificationType.HELP,
    link: '',
    route: '',
  }),
  createNotification({
    id: 'notif-6',
    category: 'Arquivo',
    title: 'Notificação arquivada de exemplo',
    body: 'Aparece na pasta Arquivados. Dá para mover de volta à caixa de entrada.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 72),
    status: NotificationStatus.ARCHIVED,
    type: NotificationType.INFO,
    link: '',
    route: '',
  }),
];

function isNotificationsDemoRequest(url: string): boolean {
  return url.includes(NOTIFICATIONS_DEMO_ENDPOINT);
}

function cloneNotifications(): NotificationData[] {
  return notificationsStore.map((item) => ({
    ...item,
    date: new Date(item.date),
  }));
}

/**
 * Intercepta POST/PUT em /api/notifications/* e mantém a inbox em memória.
 */
export const notificationsDemoInterceptor: HttpInterceptorFn = (request, next) => {
  if (!isNotificationsDemoRequest(request.url)) {
    return next(request);
  }

  if (request.method === 'POST' && request.url.includes('/all')) {
    return of(new HttpResponse({ status: 200, body: cloneNotifications() }));
  }

  if (request.method === 'PUT' && request.url.includes('/update')) {
    const payload = request.body as NotificationUpdateRequest;
    const ids = payload.notificationIds ?? [];

    notificationsStore = notificationsStore.map((item) => {
      if (ids.includes(item.id)) {
        return { ...item, status: payload.status };
      }

      return item;
    });

    return of(new HttpResponse({ status: 200, body: {} }));
  }

  if (request.method === 'POST' && request.url.includes('/delete')) {
    const payload = request.body as NotificationDeleteRequest;
    const ids = payload.notificationIds ?? [];

    notificationsStore = notificationsStore.filter((item) => !ids.includes(item.id));

    return of(new HttpResponse({ status: 200, body: {} }));
  }

  return next(request);
};
