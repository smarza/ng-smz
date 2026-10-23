import { describe, expect, it } from 'vitest';
import { SmzContentType } from './content-types';
import { aggregateNumbers, computeFooterValue, formatFooterValue, hasFooter } from './table-footer';

const items = [{ price: 10, nested: { qty: '2' } }, { price: 5.5, nested: { qty: 3 } }, { price: null, nested: { qty: 'x' } }];
const footer = (over: object = {}): { isEnabled: true; aggregate: 'sum' } => ({ isEnabled: true, aggregate: 'sum' as const, ...over });

describe('table footer', () => {
  it('sums, ignoring non numeric cells and reading nested fields', () => {
    expect(computeFooterValue({ field: 'price', footer: footer() }, items)).toBe(15.5);
    expect(computeFooterValue({ field: 'nested.qty', footer: footer() }, items)).toBe(5);
  });

  it('supports avg, min, max and count', () => {
    expect(aggregateNumbers([2, 4], 'avg')).toBe(3);
    expect(aggregateNumbers([2, 4], 'min')).toBe(2);
    expect(aggregateNumbers([2, 4], 'max')).toBe(4);
    expect(aggregateNumbers([], 'min')).toBeNull();
    expect(computeFooterValue({ field: 'price', footer: footer({ aggregate: 'count' }) }, items)).toBe(3);
  });

  it('returns null when disabled and uses compute override', () => {
    expect(computeFooterValue({ field: 'price', footer: footer({ isEnabled: false }) }, items)).toBeNull();
    expect(computeFooterValue({ field: 'price' }, items)).toBeNull();
    expect(computeFooterValue({ field: 'price', footer: footer({ compute: (r: unknown[]) => r.length * 2 }) }, items)).toBe(6);
  });

  it('sums an empty list to 0', () => {
    expect(computeFooterValue({ field: 'price', footer: footer() }, [])).toBe(0);
    expect(computeFooterValue({ field: 'price', footer: footer() }, null)).toBe(0);
  });

  it('formats values', () => {
    const currency = { footer: footer(), content: { type: SmzContentType.CURRENCY } as never };
    expect(formatFooterValue(currency, 1234.5).replace(/\u00a0/g, ' ')).toBe('R$ 1.234,50');
    expect(formatFooterValue({ footer: footer({ format: (v: number | string) => `#${v}` }) }, 3)).toBe('#3');
    expect(formatFooterValue({ footer: footer() }, null)).toBe('');
    expect(formatFooterValue({ footer: footer() }, 'abc')).toBe('abc');
  });

  it('detects the footer row', () => {
    expect(hasFooter([{ isVisible: true, footer: footer() }])).toBe(true);
    expect(hasFooter([{ isVisible: false, footer: footer() }])).toBe(false);
    expect(hasFooter([{ isVisible: true, footer: footer({ isEnabled: false, label: 'Total' }) }])).toBe(true);
    expect(hasFooter([{ isVisible: true }])).toBe(false);
    expect(hasFooter(null)).toBe(false);
  });
});
