import {
  applySubmitAttemptValidationFeedback,
  collectFormValidationIssues,
  createFormGroupFromFormSubtree,
} from '@ngx-smz/ui-spec-render';

import type { DeclarativeCatalogActionHandlerContext } from '../declarative-catalog-action-handler.types';
import { resolveLiveFormGroup, resolveValidationMessagesByField } from '../shared/form-collection-helpers';
import { findFormNodeByFormId, isPlainObject, readStateAtPath } from '../shared/tree-state-helpers';

export function handleSubmitForm(context: DeclarativeCatalogActionHandlerContext): void {
  const { activation, emitAction, changeDetectorRef, readJsonRenderTreeSpec, readSpecificationState } = context;
  const params = activation.params;
  const formId = typeof params['formId'] === 'string' ? params['formId'] : '';

  if (formId === '') {
    return;
  }

  const afterValidateStatePath =
    typeof params['afterValidateStatePath'] === 'string' ? params['afterValidateStatePath'] : '';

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

    if (afterValidateStatePath !== '') {
      const specState = readSpecificationState();
      const snapshot = readStateAtPath(specState, afterValidateStatePath);

      if (!isPlainObject(snapshot) || snapshot['valid'] !== true) {
        return;
      }
    }

    const validationMessagesByField = resolveValidationMessagesByField(formId, activation.forms);
    const validationErrors = collectFormValidationIssues(liveFormGroup, validationMessagesByField);
    const value = liveFormGroup.getRawValue() as Record<string, unknown>;

    emitAction({
      actionName: 'submit_form',
      params: { ...params, formId },
      formContext: {
        formId,
        value,
        valid: liveFormGroup.valid,
        dirty: liveFormGroup.dirty,
        touched: liveFormGroup.touched,
        validationErrors,
      },
    });
  });
}
