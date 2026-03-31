import type { DeclarativeCatalogActionHandlerContext } from '../declarative-catalog-action-handler.types';

export function handleDispatch(context: DeclarativeCatalogActionHandlerContext): void {
  const { activation, emitAction } = context;

  emitAction({
    actionName: 'dispatch',
    params: { ...activation.params },
  });
}
