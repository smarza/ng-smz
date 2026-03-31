import { resolveNavigateDestinationFromParams, type SmzRendererActionEvent } from '@ngx-smz/ui-spec-render';

import type { DeclarativeCatalogActionHandlerContext } from '../declarative-catalog-action-handler.types';

/**
 * Resolves navigation params and emits a **`navigate`** host action (button path default).
 */
export function emitNavigateCatalogActionFromParams(
  emitAction: (event: SmzRendererActionEvent) => void,
  params: Record<string, unknown>,
): void {
  const destination = resolveNavigateDestinationFromParams(params);

  if (destination === undefined || destination === '') {
    return;
  }

  const paramsRecord = { ...params };

  if (paramsRecord['to'] === undefined && paramsRecord['url'] === undefined) {
    paramsRecord['to'] = destination;
  }

  emitAction({
    actionName: 'navigate',
    params: paramsRecord,
    destination,
  });
}

export function handleNavigate(context: DeclarativeCatalogActionHandlerContext): void {
  emitNavigateCatalogActionFromParams(context.emitAction, { ...context.activation.params });
}
