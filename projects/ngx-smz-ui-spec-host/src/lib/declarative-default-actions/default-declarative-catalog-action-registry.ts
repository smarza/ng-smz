import type { JsonRenderCatalogActionName } from '@ngx-smz/ui-spec';

import type { DeclarativeCatalogActionHandler } from './declarative-catalog-action-handler.types';
import { handleApiCall } from './handlers/handle-api-call';
import { handleDispatch } from './handlers/handle-dispatch';
import { handleExportData } from './handlers/handle-export-data';
import { handleNavigate } from './handlers/handle-navigate';
import { handleSetState } from './handlers/handle-set-state';
import { handleSubmitForm } from './handlers/handle-submit-form';
import { handleValidateForm } from './handlers/handle-validate-form';

/**
 * Map of catalog action names to default handlers (**FR-007**).
 */
export type DeclarativeCatalogActionRegistry = Record<JsonRenderCatalogActionName, DeclarativeCatalogActionHandler>;

/**
 * Builds the default handler registry for the declarative renderer shell.
 */
export function createDefaultDeclarativeCatalogActionRegistry(): DeclarativeCatalogActionRegistry {
  const submitFormHandler = handleSubmitForm;

  return {
    apiCall: handleApiCall,
    dispatch: handleDispatch,
    export_data: handleExportData,
    navigate: handleNavigate,
    setState: handleSetState,
    submit_form: submitFormHandler,
    submitForm: submitFormHandler,
    validateForm: handleValidateForm,
  };
}
