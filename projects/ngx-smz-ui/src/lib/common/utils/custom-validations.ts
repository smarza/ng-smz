import { UntypedFormControl } from '@angular/forms';
import { replaceAll } from './utils';

// custom validator to check that two fields match
export function MustMatch(matchingControlName: string): (control: UntypedFormControl) => Record<string, unknown> {
  const normalizedMatchingControlName = replaceAll(matchingControlName, '.', '_') as string;

  return (control: UntypedFormControl): Record<string, unknown> => {
    const value = control.value as unknown;

    if (control.parent != null) {
      const controls = control.parent.controls as Record<string, { value?: unknown }>;
      const matchingControl = controls[normalizedMatchingControlName];
      const matchingValue = matchingControl != null && 'value' in matchingControl
        ? matchingControl.value
        : undefined;

      if (matchingValue !== value) {
        return { mustmatch: true };
      }
    }

    return {};
  };
}

export function MustBeUnique(options: string[]): (control: UntypedFormControl) => Record<string, unknown> {
  return (control: UntypedFormControl): Record<string, unknown> => {
    const input = control.value as string | undefined;
    const inputLower = input?.toString()?.toLowerCase();
    if (options.findIndex(x => x?.toString()?.toLowerCase() === inputLower) !== -1) {
      return { unique: true };
    }

    return {};
  };
}