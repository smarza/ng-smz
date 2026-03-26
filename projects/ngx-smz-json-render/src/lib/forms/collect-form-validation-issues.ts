import { AbstractControl, FormArray, FormControl, FormGroup } from '@angular/forms';

import type { SmzFormControlValidationIssue } from '../types/json-render-events.types';

/**
 * Collects Angular validation errors for every invalid control under `root`, using dot-separated paths.
 */
export function collectFormValidationIssues(root: AbstractControl): SmzFormControlValidationIssue[] {
  return collectFromControl(root, '');
}

function collectFromControl(control: AbstractControl, path: string): SmzFormControlValidationIssue[] {
  const results: SmzFormControlValidationIssue[] = [];

  if (control instanceof FormGroup) {
    for (const key of Object.keys(control.controls)) {
      const child = control.controls[key];
      const childPath = path === '' ? key : `${path}.${key}`;

      results.push(...collectFromControl(child, childPath));
    }

    if (hasValidationErrors(control)) {
      results.push({
        controlPath: path === '' ? '(group)' : path,
        errors: control.errors as Record<string, unknown>,
      });
    }

    return results;
  }

  if (control instanceof FormArray) {
    for (let index = 0; index < control.controls.length; index++) {
      const childPath = path === '' ? String(index) : `${path}.${index}`;

      results.push(...collectFromControl(control.at(index), childPath));
    }

    if (hasValidationErrors(control)) {
      results.push({
        controlPath: path === '' ? '(array)' : path,
        errors: control.errors as Record<string, unknown>,
      });
    }

    return results;
  }

  if (control instanceof FormControl) {
    if (hasValidationErrors(control)) {
      results.push({
        controlPath: path,
        errors: control.errors as Record<string, unknown>,
      });
    }

    return results;
  }

  return results;
}

function hasValidationErrors(control: AbstractControl): boolean {
  return control.errors !== null && Object.keys(control.errors).length > 0;
}
