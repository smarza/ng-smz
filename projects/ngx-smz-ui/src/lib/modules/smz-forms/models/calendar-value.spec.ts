import '@angular/compiler';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { describe, expect, it } from 'vitest';

import { CONTROL_FUNCTIONS } from './control-type-functions';
import { SmzCalendarControl, SmzControlType } from './control-types';

function calendarValue(config: Partial<SmzCalendarControl>, picked: unknown): unknown {
  const input = { propertyName: 'when', type: SmzControlType.CALENDAR, ...config } as SmzCalendarControl;
  const form = new UntypedFormGroup({ when: new UntypedFormControl(picked) });

  return (CONTROL_FUNCTIONS[SmzControlType.CALENDAR].getValue(form, input, true) as { when: unknown }).when;
}

describe('calendar getValue', () => {
  const picked = new Date(2026, 11, 11, 23, 50);

  it('turns a date-only value into UTC midnight of the picked day', () => {
    expect(calendarValue({}, picked)).toEqual(new Date(Date.UTC(2026, 11, 11)));
  });

  it('keeps the picked time of a timeOnly calendar', () => {
    const value = calendarValue({ timeOnly: true }, picked) as Date;

    expect(value.getHours()).toBe(23);
    expect(value.getMinutes()).toBe(50);
  });

  it('keeps the value of a calendar with showTime', () => {
    expect(calendarValue({ showTime: true }, picked)).toBe(picked);
  });

  it('keeps the value of a calendar with timeOnly and showTime', () => {
    expect(calendarValue({ timeOnly: true, showTime: true }, picked)).toBe(picked);
  });

  it('returns an empty value untouched', () => {
    expect(calendarValue({}, null)).toBeNull();
    expect(calendarValue({ timeOnly: true }, '')).toBe('');
  });
});
