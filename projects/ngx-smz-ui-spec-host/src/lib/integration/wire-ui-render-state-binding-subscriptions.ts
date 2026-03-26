import type { CollectedFormModels } from '@ngx-smz/ui-spec-render';

import type { UiRenderStateBindingDescriptor, UiRenderStateBindingPatchEvent } from './ui-render-state-binding.types';

/**
 * Subscribes to reactive form controls that carry `bindingStatePath` metadata and forwards value changes to the host.
 */
export function wireUiRenderStateBindingSubscriptions(
  forms: CollectedFormModels,
  bindings: readonly UiRenderStateBindingDescriptor[],
  emit: (event: UiRenderStateBindingPatchEvent) => void,
): () => void {
  const subscriptions: Array<{ unsubscribe: () => void }> = [];

  for (const binding of bindings) {
    const formGroup = forms.reactiveFormByFormId.get(binding.formId);
    const control = formGroup?.get(binding.controlName);

    if (control === undefined) {
      continue;
    }

    const sub = control.valueChanges.subscribe((value) => {
      emit({
        type: 'state_patch',
        path: binding.statePath,
        value,
      });
    });

    subscriptions.push(sub);
  }

  return () => {
    for (const subscription of subscriptions) {
      subscription.unsubscribe();
    }
  };
}
