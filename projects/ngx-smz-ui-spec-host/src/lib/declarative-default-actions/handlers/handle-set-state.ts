import type { DeclarativeCatalogActionHandlerContext } from '../declarative-catalog-action-handler.types';

export function handleSetState(context: DeclarativeCatalogActionHandlerContext): void {
  const { activation, emitAction } = context;

  emitAction({
    actionName: 'setState',
    params: { ...activation.params },
  });
}
