import type { DeclarativeCatalogActionHandlerContext } from '../declarative-catalog-action-handler.types';

export function handleApiCall(context: DeclarativeCatalogActionHandlerContext): void {
  const { activation, emitAction } = context;

  emitAction({
    actionName: 'apiCall',
    params: { ...activation.params },
  });
}
