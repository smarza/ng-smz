import { AbstractControl, FormArray, FormControl, FormGroup } from '@angular/forms';

import type { SmzFormControlValidationIssue } from '../types/json-render-events.types';

/**
 * Collects Angular validation errors for every invalid control under `root`, using dot-separated paths.
 */
export function collectFormValidationIssues(
  root: AbstractControl,
  validationMessagesByField: Record<string, string[]> = {},
): SmzFormControlValidationIssue[] {
  return collectFromControl(root, '', validationMessagesByField);
}

function collectFromControl(
  control: AbstractControl,
  path: string,
  validationMessagesByField: Record<string, string[]>,
): SmzFormControlValidationIssue[] {
  const results: SmzFormControlValidationIssue[] = [];

  if (control instanceof FormGroup) {
    for (const key of Object.keys(control.controls)) {
      const child = control.controls[key];
      const childPath = path === '' ? key : `${path}.${key}`;

      results.push(...collectFromControl(child, childPath, validationMessagesByField));
    }

    if (hasValidationErrors(control)) {
      const errors = control.errors as Record<string, unknown>;

      results.push({
        controlPath: path === '' ? '(group)' : path,
        errors,
        messages: getMessagesForControlPath(path === '' ? '(group)' : path, errors, validationMessagesByField),
      });
    }

    return results;
  }

  if (control instanceof FormArray) {
    for (let index = 0; index < control.controls.length; index++) {
      const childPath = path === '' ? String(index) : `${path}.${index}`;

      results.push(...collectFromControl(control.at(index), childPath, validationMessagesByField));
    }

    if (hasValidationErrors(control)) {
      const errors = control.errors as Record<string, unknown>;

      results.push({
        controlPath: path === '' ? '(array)' : path,
        errors,
        messages: getMessagesForControlPath(path === '' ? '(array)' : path, errors, validationMessagesByField),
      });
    }

    return results;
  }

  if (control instanceof FormControl) {
    if (hasValidationErrors(control)) {
      const errors = control.errors as Record<string, unknown>;

      results.push({
        controlPath: path,
        errors,
        messages: getMessagesForControlPath(path, errors, validationMessagesByField),
      });
    }

    return results;
  }

  return results;
}

function hasValidationErrors(control: AbstractControl): boolean {
  return control.errors !== null && Object.keys(control.errors).length > 0;
}

function getMessagesForControlPath(
  controlPath: string,
  errors: Record<string, unknown>,
  validationMessagesByField: Record<string, string[]>,
): string[] {
  const configuredMessages = validationMessagesByField[controlPath];

  if (Array.isArray(configuredMessages) && configuredMessages.length > 0) {
    return configuredMessages;
  }

  const messages: string[] = [];

  for (const errorKey of Object.keys(errors)) {
    messages.push(`Validação inválida: ${errorKey}.`);
  }

  return messages;
}
