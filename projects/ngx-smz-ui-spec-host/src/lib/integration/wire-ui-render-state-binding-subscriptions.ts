import type { FormGroup } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';

import type { CollectedFormModels } from '@ngx-smz/ui-spec-render';

import type { UiRenderStateBindingDescriptor, UiRenderStateBindingPatchEvent } from './ui-render-state-binding.types';

/**
 * Optional tuning for {@link wireUiRenderStateBindingSubscriptions}.
 */
export interface WireUiRenderStateBindingOptions {
  /**
   * Quiet period (ms) after the last `valueChanges` before emitting patches for that form.
   * Default **150**. Use **0** in tests that expect immediate emission.
   */
  readonly debounceMilliseconds?: number;
}

const DEFAULT_STATE_BINDING_DEBOUNCE_MS = 150;

/**
 * Resolves the `FormGroup` that receives user input.
 *
 * When a declarative `Form` is rendered with `smz-form-group`, **only** `SmzForm.context.form` is updated by the user.
 * If we fall back to `reactiveFormByFormId` while `context.form` is still unset, we would subscribe to the mirror
 * `FormGroup`, mark the form as wired, and never attach to the live group — so **`context.form` must not fall back to
 * the reactive mirror** when an `SmzForm` exists for that `formId` (**US3b**).
 *
 * If there is no `SmzForm` entry (e.g. unit tests that only build reactive mirrors), use `reactiveFormByFormId`.
 */
function resolveFormGroupForBinding(forms: CollectedFormModels, formId: string): FormGroup | undefined {
  const smzForm = forms.smzFormByFormId.get(formId);

  if (smzForm !== undefined) {
    const fromSmzContext = smzForm.context?.form;

    if (fromSmzContext != null) {
      return fromSmzContext as FormGroup;
    }

    return undefined;
  }

  return forms.reactiveFormByFormId.get(formId);
}

function groupBindingsByFormId(bindings: readonly UiRenderStateBindingDescriptor[]): Map<string, UiRenderStateBindingDescriptor[]> {
  const map = new Map<string, UiRenderStateBindingDescriptor[]>();

  for (const binding of bindings) {
    const list = map.get(binding.formId) ?? [];

    list.push(binding);
    map.set(binding.formId, list);
  }

  return map;
}

const MAX_STATE_BINDING_WIRE_ATTEMPTS = 120;

/**
 * Subscribes to the live `FormGroup` from `smz-form-group` (or the reactive mirror) and forwards value updates.
 * Uses `FormGroup.valueChanges` so we track the same aggregate form the SMZ inputs mutate (**US3b**).
 * Applies {@link WireUiRenderStateBindingOptions.debounceMilliseconds} to the value stream to limit rapid bursts.
 * Retries until bound controls appear in `getRawValue()` (SMZ assigns `context.form` asynchronously) or attempts are exhausted.
 */
export function wireUiRenderStateBindingSubscriptions(
  forms: CollectedFormModels,
  bindings: readonly UiRenderStateBindingDescriptor[],
  emit: (event: UiRenderStateBindingPatchEvent) => void,
  options?: WireUiRenderStateBindingOptions,
): () => void {
  const subscriptions: Array<{ unsubscribe: () => void }> = [];
  const wiredFormIds = new Set<string>();
  let cancelled = false;
  let scheduledHandle: ReturnType<typeof setTimeout> | undefined;
  let attempts = 0;

  const debounceMs = options?.debounceMilliseconds ?? DEFAULT_STATE_BINDING_DEBOUNCE_MS;

  const bindingsByFormId = groupBindingsByFormId(bindings);

  const trySubscribe = (): void => {
    if (cancelled) {
      return;
    }

    attempts += 1;

    let pending = false;

    for (const [formId, formBindings] of bindingsByFormId) {
      if (wiredFormIds.has(formId)) {
        continue;
      }

      const formGroup = resolveFormGroupForBinding(forms, formId);

      if (formGroup === undefined) {
        pending = true;
        continue;
      }

      const raw = formGroup.getRawValue() as Record<string, unknown>;
      const controlsReady = formBindings.every((binding) => Object.prototype.hasOwnProperty.call(raw, binding.controlName));

      if (!controlsReady) {
        pending = true;
        continue;
      }

      const valueStream =
        debounceMs > 0 ? formGroup.valueChanges.pipe(debounceTime(debounceMs)) : formGroup.valueChanges;

      const sub = valueStream.subscribe((value) => {
        const record = value as Record<string, unknown>;

        for (const binding of formBindings) {
          if (Object.prototype.hasOwnProperty.call(record, binding.controlName)) {
            emit({
              type: 'state_patch',
              path: binding.statePath,
              value: record[binding.controlName],
            });
          }
        }
      });

      subscriptions.push(sub);
      wiredFormIds.add(formId);
    }

    if (wiredFormIds.size < bindingsByFormId.size && pending && attempts < MAX_STATE_BINDING_WIRE_ATTEMPTS) {
      scheduledHandle = setTimeout(trySubscribe, 0);
    }
  };

  trySubscribe();

  return () => {
    cancelled = true;

    if (scheduledHandle !== undefined) {
      clearTimeout(scheduledHandle);
    }

    for (const subscription of subscriptions) {
      subscription.unsubscribe();
    }
  };
}
