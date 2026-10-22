import '@angular/compiler';
import { describe, expect, it, vi } from 'vitest';
import { FormControl, UntypedFormGroup } from '@angular/forms';

import { SmzFormViewdata } from './form-viewdata';

vi.mock('../../../common/utils/utils', () => ({
  createObjectFromString: (): Record<string, unknown> => ({}),
  deepMerge: (a: unknown): unknown => a,
}));
vi.mock('./control-type-functions', () => ({
  CONTROL_FUNCTIONS: {
    text: {
      getValue: (form: UntypedFormGroup, input: { propertyName: string }): Record<string, unknown> =>
        ({ [input.propertyName]: (form.get(input.propertyName) as FormControl<unknown>).value }),
    },
  },
}));

type ViewdataArgs = ConstructorParameters<typeof SmzFormViewdata>;

function createViewdata(): { viewdata: SmzFormViewdata; form: UntypedFormGroup } {
  const form = new UntypedFormGroup({ name: new FormControl('a') });
  const input = { propertyName: 'name', type: 'text', isVisible: true, defaultValue: 'a', _inputFormControl: form.controls['name'] };
  const config = { groups: [{ children: [input] }] } as unknown as ViewdataArgs[0];
  const messages = { getMessagesByPropertyName: (): Record<string, string[]> => ({}) } as unknown as ViewdataArgs[4];
  const viewdata = new SmzFormViewdata(config, form, null as unknown as ViewdataArgs[2], null as unknown as ViewdataArgs[3], messages);
  return { viewdata, form };
}

describe('SmzFormViewdata hasUnsavedChanges', () => {
  it('is false when nothing changed', () => {
    const { viewdata } = createViewdata();
    viewdata.resetState();
    viewdata.getData();
    viewdata.updateState();
    expect(viewdata.getData().hasUnsavedChanges).toBe(false);
  });

  it('is true on getData() after the form changed (statusChanges payload)', () => {
    const { viewdata, form } = createViewdata();
    viewdata.resetState();
    form.controls['name'].setValue('b');
    viewdata.getData();
    viewdata.updateState();
    expect(viewdata.hasChangesFromInitialState).toBe(true);
    expect(viewdata.getData().hasUnsavedChanges).toBe(true);
  });

  it('returns to false after the state is reset (undoChanges)', () => {
    const { viewdata, form } = createViewdata();
    viewdata.resetState();
    form.controls['name'].setValue('b');
    viewdata.getData();
    viewdata.updateState();
    form.controls['name'].setValue('a');
    viewdata.resetState();
    viewdata.updateState();
    expect(viewdata.getData().hasUnsavedChanges).toBe(false);
  });
});
