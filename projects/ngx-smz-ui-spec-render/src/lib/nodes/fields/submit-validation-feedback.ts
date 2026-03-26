import type { FormGroup } from '@angular/forms';

/**
 * Surfaces field-level validation after a submit attempt on an invalid form (FR-008).
 * Uses the live {@link FormGroup} instance bound to `smz-form-group` for the target form.
 */
export function applySubmitAttemptValidationFeedback(formGroup: FormGroup): void {
  formGroup.markAllAsTouched();
}
