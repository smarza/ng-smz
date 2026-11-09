import '@angular/compiler';
import { describe, expect, it } from 'vitest';

import { SmzControlType, SmzControlTypes } from '../models/control-types';
import { SmzForm } from '../models/smz-forms';
import { SmzFormsManagerService } from './smz-forms-manager.service';
import { SmzFormsVisibilityService } from './smz-forms-visibility.service';

const FORM_ID = 'f1';

interface FakeInput {
  propertyName: string;
  type: SmzControlType;
  defaultValue?: unknown;
  isVisible?: boolean;
  visibilityDependsOn?: { propertyName: string; reversed: boolean; conditions?: unknown[]; condition?: unknown };
}

function radio(propertyName: string, defaultValue: string, dependsOn?: string, conditions?: string[], reversed: boolean = false): FakeInput {
  return {
    propertyName, type: SmzControlType.RADIO, defaultValue, isVisible: true,
    visibilityDependsOn: dependsOn ? { propertyName: dependsOn, reversed, conditions } : undefined,
  };
}

function setup(inputs: FakeInput[]): { service: SmzFormsVisibilityService; byName: Record<string, FakeInput>; pick: (name: string, value: unknown) => void } {
  const service = new SmzFormsVisibilityService();
  const manager = new SmzFormsManagerService(null as never, service);
  const form = { formId: FORM_ID, groups: [{ children: inputs }] } as unknown as SmzForm<unknown>;
  const values: Record<string, unknown> = {};
  const byName: Record<string, FakeInput> = {};

  for (const input of inputs) {
    byName[input.propertyName] = input;
    values[input.propertyName] = input.defaultValue;
  }
  for (const input of inputs) {
    manager.setupVisibilityServices(input as unknown as SmzControlTypes, form);
    manager.setupVisibilityValueResolver(input as unknown as SmzControlTypes, form, () => values[input.propertyName]);
  }

  const pick = (name: string, value: unknown): void => {
    values[name] = value;
    service.setValue(byName[name] as never, FORM_ID, { value });
  };

  return { service, byName, pick };
}

describe('SmzFormsVisibilityService cascade', () => {
  const chain = (): FakeInput[] => [
    radio('importRtiData', 'no'),
    radio('rtiMappingBehavior', 'new', 'importRtiData', ['yes']),
    { propertyName: 'planning', type: SmzControlType.DROPDOWN, isVisible: true, visibilityDependsOn: { propertyName: 'rtiMappingBehavior', reversed: false, conditions: ['existing'] } },
  ];

  it('issue scenario: hide and re-show keeps the chain consistent', () => {
    const { byName, pick } = setup(chain());
    expect(byName['rtiMappingBehavior'].isVisible).toBe(false);
    expect(byName['planning'].isVisible).toBe(false);

    pick('importRtiData', 'yes');
    expect(byName['rtiMappingBehavior'].isVisible).toBe(true);
    expect(byName['planning'].isVisible).toBe(false);

    pick('rtiMappingBehavior', 'existing');
    expect(byName['planning'].isVisible).toBe(true);

    pick('importRtiData', 'no');
    expect(byName['rtiMappingBehavior'].isVisible).toBe(false);
    expect(byName['planning'].isVisible).toBe(false);

    pick('importRtiData', 'yes');
    expect(byName['rtiMappingBehavior'].isVisible).toBe(true);
    // the radio still holds "existing" -> the dropdown must come back
    expect(byName['planning'].isVisible).toBe(true);
  });

  it('computes the initial visibility with a radio dependency', () => {
    const { byName } = setup([radio('a', 'yes'), radio('b', 'x', 'a', ['yes'])]);
    expect(byName['b'].isVisible).toBe(true);
  });

  it('supports reversed conditions on a radio dependency', () => {
    const { byName, pick } = setup([radio('a', 'yes'), radio('b', 'x', 'a', ['yes'], true)]);
    expect(byName['b'].isVisible).toBe(false);
    pick('a', 'no');
    expect(byName['b'].isVisible).toBe(true);
  });

  it('resolves the initial visibility of a 3-level chain', () => {
    const { byName } = setup([radio('a', 'yes'), radio('b', 'on', 'a', ['yes']), radio('c', 'z', 'b', ['on'])]);
    expect(byName['b'].isVisible).toBe(true);
    expect(byName['c'].isVisible).toBe(true);

    const hidden = setup([radio('a', 'no'), radio('b', 'on', 'a', ['yes']), radio('c', 'z', 'b', ['on'])]);
    expect(hidden.byName['b'].isVisible).toBe(false);
    expect(hidden.byName['c'].isVisible).toBe(false);
  });

  it('cascades through 3+ levels', () => {
    const { byName, pick } = setup([
      radio('a', 'yes'), radio('b', 'on', 'a', ['yes']), radio('c', 'on', 'b', ['on']), radio('d', 'q', 'c', ['on']),
    ]);
    expect(byName['d'].isVisible).toBe(true);

    pick('a', 'no');
    expect([byName['b'].isVisible, byName['c'].isVisible, byName['d'].isVisible]).toEqual([false, false, false]);

    pick('a', 'yes');
    expect([byName['b'].isVisible, byName['c'].isVisible, byName['d'].isVisible]).toEqual([true, true, true]);
  });

  it('hides dependents of a hidden input even with a reversed condition', () => {
    const { byName, pick } = setup([radio('a', 'yes'), radio('b', 'on', 'a', ['yes']), radio('c', 'z', 'b', ['off'], true)]);
    expect(byName['c'].isVisible).toBe(true);
    pick('a', 'no');
    expect(byName['c'].isVisible).toBe(false);
    pick('a', 'yes');
    expect(byName['c'].isVisible).toBe(true);
  });

  it('does not loop forever on circular dependencies', () => {
    const { byName, pick } = setup([radio('a', 'x', 'b', ['x']), radio('b', 'x', 'a', ['x'])]);
    expect(() => pick('a', 'x')).not.toThrow();
    expect(() => pick('b', 'y')).not.toThrow();
    expect(typeof byName['a'].isVisible).toBe('boolean');
  });

  it('normalizes dropdown objects and multi-select arrays read from the control', () => {
    const service = new SmzFormsVisibilityService();
    expect(service.normalizeValue(SmzControlType.DROPDOWN, { id: 'k', name: 'K' })).toBe('k');
    expect(service.normalizeValue(SmzControlType.MULTI_SELECT, [{ id: 1 }, 2])).toEqual([1, 2]);
  });
});
