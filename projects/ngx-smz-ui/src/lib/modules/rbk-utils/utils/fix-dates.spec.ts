import { firstValueFrom, of } from 'rxjs';
import { describe, expect, it } from 'vitest';

import { fixDates } from './operators';
import { fixDateProperties } from './utils';

describe('fixDateProperties', () => {
  it('drops the time of *Date keys by default', () => {
    const data: Record<string, unknown> = { scheduleDate: '2026-12-11T15:30:00Z', dateOfIssue: '2026-12-11T15:30:00Z' };

    fixDateProperties(data);

    expect(data.scheduleDate).toEqual(new Date(2026, 11, 11));
    expect(data.dateOfIssue).toEqual(new Date(2026, 11, 11));
  });

  it('keeps the instant of keys listed in keepTime, at any depth', () => {
    const data = {
      scheduleDate: '2026-12-11T23:10:00Z' as unknown,
      startDate: '2026-12-11T23:10:00Z' as unknown,
      items: [{ scheduleDate: '2026-12-12T02:50:00Z' as unknown }],
    };

    fixDateProperties(data, { keepTime: ['scheduleDate'] });

    expect(data.scheduleDate).toEqual(new Date('2026-12-11T23:10:00Z'));
    expect(data.items[0].scheduleDate).toEqual(new Date('2026-12-12T02:50:00Z'));
    expect(data.startDate).toEqual(new Date(2026, 11, 11));
  });

  it('reads an epoch number in a keepTime key as before', () => {
    const data: Record<string, unknown> = { scheduleDate: 1797030600 };

    fixDateProperties(data, { keepTime: ['scheduleDate'] });

    expect(data.scheduleDate).toEqual(new Date(1797030600000));
  });

  it('leaves values that are already a Date', () => {
    const date = new Date('2026-12-11T23:10:00Z');
    const data = { scheduleDate: date };

    fixDateProperties(data);

    expect(data.scheduleDate).toBe(date);
  });
});

describe('fixDates', () => {
  it('drops the time of *Date keys without options', async () => {
    const result = await firstValueFrom(of({ scheduleDate: '2026-12-11T15:30:00Z' } as { scheduleDate: unknown }).pipe(fixDates()));

    expect(result.scheduleDate).toEqual(new Date(2026, 11, 11));
  });

  it('passes keepTime to the conversion', async () => {
    const result = await firstValueFrom(
      of({ scheduleDate: '2026-12-11T23:10:00Z' } as { scheduleDate: unknown }).pipe(fixDates({ keepTime: ['scheduleDate'] })),
    );

    expect(result.scheduleDate).toEqual(new Date('2026-12-11T23:10:00Z'));
  });
});
