import type { FormGroup } from '@angular/forms';
import type { CollectedFormModels } from '@ngx-smz/ui-spec-render';

export function resolveLiveFormGroup(formId: string, forms: CollectedFormModels): FormGroup | undefined {
  const smzForm = forms.smzFormByFormId.get(formId);
  const fromSmzContext = smzForm?.context?.form;

  if (fromSmzContext != null) {
    return fromSmzContext as FormGroup;
  }

  return forms.reactiveFormByFormId.get(formId);
}

export function resolveValidationMessagesByField(formId: string, forms: CollectedFormModels): Record<string, string[]> {
  const smzForm = forms.smzFormByFormId.get(formId);
  const contextDataFactory = smzForm?.context?.data;

  if (typeof contextDataFactory !== 'function') {
    return {};
  }

  const response = contextDataFactory();

  if (response?.validationMessagesByField == null) {
    return {};
  }

  return response.validationMessagesByField;
}
