import type { DeclarativeCatalogActionHandlerContext } from '../declarative-catalog-action-handler.types';

export function handleExportData(context: DeclarativeCatalogActionHandlerContext): void {
  const { activation, emitAction } = context;

  emitAction({
    actionName: 'export_data',
    params: { ...activation.params },
  });
}
