export interface NotificationsUseCase {
  id: string;
  title: string;
  description: string;
  snippet: string;
}

const SNIPPET_SETUP = `import { SmzUiBuilder } from '@ngx-smz/core';

export const UiBuilder = new SmzUiBuilder()
  // ...
  .notifications()
    .setUpdateRate(60000)
    .setItemsPerPage(5)
    .setPagination([5, 10])
    .setWidth('28rem')
    .setZIndex(2000)
    .builder;

// Layout (header / topbar)
import { SmzNotificationsModule } from '@ngx-smz/core';

<smz-ui-notifications></smz-ui-notifications>`;

const SNIPPET_API = `// POST {serverUrl}{url}/all     → NotificationData[]
// PUT  {serverUrl}{url}/update  → { notificationIds, status }
// POST {serverUrl}{url}/delete  → { notificationIds }

enum NotificationStatus { NEW, NOTIFIED, VIEWED, ARCHIVED }
enum NotificationType { SUCCESS, INFO, WARNING, DANGER, HELP }

interface NotificationData {
  id: string;
  category: string;
  title: string;
  body: string;
  date: Date;
  status: NotificationStatus;
  type: NotificationType;
  link: string;   // abre em nova aba
  route: string;  // Navigate do NGXS Router
  searchData: string;
}`;

const SNIPPET_CONFIG = `new SmzUiBuilder()
  .notifications()
    .setTitle('Notificações')
    .setEmptyMessage('Nenhuma notificação encontrada')
    .hideIndicators()      // oculta barra de tipo (success/info/...)
    .hideRefreshButton()   // oculta botão atualizar na lista
    .setApiUrl('/api/notifications')
    .builder;`;

const SNIPPET_BEHAVIOR = `// O sino aparece no header após o primeiro LoadAll bem-sucedido.
// No app real, SmzNotificationsService carrega após login (isAuthenticated).
// Neste demo o layout dispara LoadAll ao iniciar (sem auth).

// Ações na UI:
// - Clique na linha → MarkAsViewed
// - Arquivar / Mover para inbox / Excluir (lote ou item)
// - route preenchido → Navigate; link preenchido → window.open`;

export const NOTIFICATIONS_USE_CASES: NotificationsUseCase[] = [
  {
    id: 'setup',
    title: 'Setup',
    description:
      'Ative com .notifications() no SmzUiBuilder e coloque <smz-ui-notifications> no layout (header/topbar).',
    snippet: SNIPPET_SETUP,
  },
  {
    id: 'api',
    title: 'Contrato da API',
    description:
      'Inbox persistida via HTTP. Neste demo um interceptor responde localmente em /api/notifications.',
    snippet: SNIPPET_API,
  },
  {
    id: 'config',
    title: 'Opções de configuração',
    description:
      'Título, paginação, indicadores de tipo, refresh e URL da API via SmzUiNotificationsBuilder.',
    snippet: SNIPPET_CONFIG,
  },
  {
    id: 'behavior',
    title: 'Comportamento da UI',
    description:
      'Badge com novos, pastas Caixa de Entrada / Arquivados, clique para marcar como vista e ações em lote.',
    snippet: SNIPPET_BEHAVIOR,
  },
];
