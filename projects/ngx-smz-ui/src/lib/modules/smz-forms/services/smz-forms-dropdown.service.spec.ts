import '@angular/compiler';
import { FormControl } from '@angular/forms';
import { describe, expect, it } from 'vitest';

import { SmzFormBaseLinkedControl } from '../models/control-types';
import { SmzFormsDropdownService } from './smz-forms-dropdown.service';

const FORM_ID = 'f1';

const YEARS = [
  { parentId: 'A', data: [{ id: 'A1', name: '2024' }] },
  { parentId: 'B', data: [{ id: 'B1', name: '2026' }] },
];

function setup(defaultValue: unknown): { service: SmzFormsDropdownService; control: FormControl; parent: SmzFormBaseLinkedControl; statusEmissions: () => number } {
  const service = new SmzFormsDropdownService();
  const control = new FormControl<unknown>({ id: 'A1', name: '2024' });
  let emissions = 0;
  control.statusChanges.subscribe(() => { emissions += 1; });

  const parent = { propertyName: 'plant' } as unknown as SmzFormBaseLinkedControl;
  const linked = { propertyName: 'year', options: YEARS, defaultValue, dependsOn: { propertyName: 'plant' }, _inputFormControl: control } as unknown as SmzFormBaseLinkedControl;

  service.registryDependsOnData(parent, FORM_ID);
  service.registryDependsOnData(linked, FORM_ID);
  service.registryObserver(linked, FORM_ID);

  return { service, control, parent, statusEmissions: () => emissions };
}

describe('SmzFormsDropdownService (linked dropdown)', () => {
  it('entrega ao linked dropdown as opções do valor selecionado no pai', () => {
    const { service, parent } = setup(null);
    service.setValue(parent, FORM_ID, { originalEvent: null, value: { id: 'B', name: 'Plant B' } });
    expect(service.observers[`${FORM_ID}year`].options.value).toEqual(YEARS[1].data);
  });

  // ng-smz#86: `defaultValue: undefined` deixou de limpar o controle quando `== null` virou `=== null`.
  it.each([[null], [undefined]])('sem valor padrão (%s): limpa o controle e emite statusChanges quando o pai muda', (defaultValue) => {
    const { service, control, parent, statusEmissions } = setup(defaultValue);
    service.setValue(parent, FORM_ID, { originalEvent: null, value: { id: 'B', name: 'Plant B' } });
    expect(control.value).toBe('');
    expect(statusEmissions()).toBe(1);
  });

  it('com valor padrão: não mexe no controle (quem aplica é o componente)', () => {
    const { service, control, parent, statusEmissions } = setup('B1');
    service.setValue(parent, FORM_ID, { originalEvent: null, value: { id: 'B', name: 'Plant B' } });
    expect(control.value).toEqual({ id: 'A1', name: '2024' });
    expect(statusEmissions()).toBe(0);
  });
});
