import type { JsonRenderCatalogActionName } from '@ngx-smz/ui-spec';

import type { DeclarativeCatalogActionHandler } from './declarative-catalog-action-handler.types';

/**
 * Map of catalog action names to default handlers. Populated in User Story 3; until then the map is empty.
 */
export type DeclarativeCatalogActionRegistry = Partial<
  Record<JsonRenderCatalogActionName, DeclarativeCatalogActionHandler>
>;

/**
 * Builds the default handler registry for the declarative renderer shell. Handlers are registered in User Story 3.
 */
export function createDefaultDeclarativeCatalogActionRegistry(): DeclarativeCatalogActionRegistry {
  return {};
}
