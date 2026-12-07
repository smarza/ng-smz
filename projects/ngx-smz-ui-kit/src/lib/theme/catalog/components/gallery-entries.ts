/**
 * Entradas da galeria de referência que mostram cada grupo de tokens de componente, quando o id da entrada não é
 * o próprio nome do grupo. É o caso dos módulos do `@ngx-smz/core` e da casca do `@ngx-smz/layout`:
 * os tokens `table.*` aparecem na entrada `smz-tables`.
 *
 * Chave: nome do grupo em kebab-case (`dynamic-dialog`). Usado pelo teste de efeito por token, pelo editor de tema
 * (preview do componente) e pela documentação.
 */
export const SMZ_TOKEN_GALLERY_ENTRIES: Record<string, string[]> = {
  'table': ['smz-tables'],
  // `tree.header.title.*` só aparece no cabeçalho do `smz-ui-tree` do core.
  'tree': ['tree', 'smz-trees'],
  'tree-with-details': ['smz-tree-with-details'],
  'dynamic-dialog': ['smz-dialogs', 'smz-ui-guides', 'smz-export-dialog'],
  'form': ['smz-forms'],
  'data-info': ['smz-data-info'],
  'export-dialog': ['smz-export-dialog'],
  'dock': ['smz-dock'],
  'messages': ['smz-messages'],
  'notifications': ['smz-notifications'],
  'faqs': ['smz-faqs'],
  'card-list': ['smz-cards'],
  'comments': ['smz-comments'],
  'document': ['smz-documents'],
  'event-timeline': ['smz-timeline'],
  'info-date': ['smz-info-date'],
  'side-content': ['smz-side-content'],
  'svg': ['smz-svg'],
  'drag-drop': ['smz-drag-drop'],
  'chart': ['smz-charts'],
  'gauge': ['smz-gauge'],
  'layout': ['layout-shell', 'layout-topbar', 'layout-menu', 'layout-footer'],
  'layout-errors': ['layout-errors'],
  'configurator': ['layout-configurator'],
  'theme-editor': ['smz-theme-editor'],
  // Sem entrada na galeria: as páginas de `smz-access` só renderizam com `.authorization()` configurado no app
  // (estados de usuários, perfis, claims e tenants) e com a API. Lista vazia = grupo ainda não conferido por captura.
  'access': [],
  // Sem entrada na galeria: `smz-tenant-switch` só aparece com usuário autenticado, `allowTenantSwitching` ligado e
  // os tenants do usuário no estado do app.
  'tenant-switch': [],
};
