import {
  applySubmitAttemptValidationFeedback,
  collectFormValidationIssues,
  createFormGroupFromFormSubtree,
} from '@ngx-smz/ui-spec-render';

import type { DeclarativeCatalogActionHandlerContext } from '../declarative-catalog-action-handler.types';
import { resolveLiveFormGroup, resolveValidationMessagesByField } from '../shared/form-collection-helpers';
import { findEnclosingFormIdForButton, findFormNodeByFormId } from '../shared/tree-state-helpers';

export function handleValidateForm(context: DeclarativeCatalogActionHandlerContext): void {
  const { activation, emitStateBindingChange, changeDetectorRef, readJsonRenderTreeSpec } = context;
  const params = activation.params;
  const treeSpec = readJsonRenderTreeSpec();

  if (treeSpec === undefined) {
    return;
  }

  const formIdFromParams = typeof params['formId'] === 'string' ? params['formId'] : '';
  const formId =
    formIdFromParams !== ''
      ? formIdFromParams
      : findEnclosingFormIdForButton(treeSpec.root, activation.sourceNodeId) ?? '';

  if (formId === '') {
    return;
  }

  const statePath = typeof params['statePath'] === 'string' ? params['statePath'] : '';

  if (statePath === '') {
    return;
  }

  queueMicrotask(() => {
    let liveFormGroup = resolveLiveFormGroup(formId, activation.forms);

    if (liveFormGroup === undefined) {
      const model = readJsonRenderTreeSpec();

      if (model !== undefined) {
        const formNode = findFormNodeByFormId(model.root, formId);

        if (formNode !== undefined) {
          liveFormGroup = createFormGroupFromFormSubtree(formNode);
        }
      }
    }

    if (liveFormGroup === undefined) {
      return;
    }

    applySubmitAttemptValidationFeedback(liveFormGroup);
    changeDetectorRef.markForCheck();

    const validationMessagesByField = resolveValidationMessagesByField(formId, activation.forms);
    const validationErrors = collectFormValidationIssues(liveFormGroup, validationMessagesByField);
    const errorsByField: Record<string, string[]> = {};

    for (const issue of validationErrors) {
      errorsByField[issue.controlPath] = issue.messages;
    }

    emitStateBindingChange({
      type: 'state_patch',
      path: statePath,
      value: {
        valid: liveFormGroup.valid,
        errors: errorsByField,
      },
    });
  });
}
