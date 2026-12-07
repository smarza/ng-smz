import { describe, expect, it } from 'vitest';
import { SmzTableState } from './table-state';
import { isSmzTableRowInteractive } from './table-row-interaction';

type RowState = Pick<SmzTableState, 'actions' | 'caption'>;

const state = (rowBehavior: object = {}, rowSelection: object = {}): RowState => ({
  actions: { rowBehavior: { isClickable: false, clickCallback: null, expandRowOnClick: false, ...rowBehavior } },
  caption: { rowSelection: { isEnabled: false, ...rowSelection } },
} as unknown as RowState);

describe('isSmzTableRowInteractive', () => {
  it('is false when the row has no click, expansion or selection', () => {
    expect(isSmzTableRowInteractive(state())).toBe(false);
    expect(isSmzTableRowInteractive(null)).toBe(false);
    expect(isSmzTableRowInteractive({} as RowState)).toBe(false);
  });

  it('is true with a click callback', () => {
    expect(isSmzTableRowInteractive(state({ isClickable: true, clickCallback: () => undefined }))).toBe(true);
  });

  it('is false when clickable has no callback', () => {
    expect(isSmzTableRowInteractive(state({ isClickable: true }))).toBe(false);
  });

  it('is true when the row expands on click', () => {
    expect(isSmzTableRowInteractive(state({ expandRowOnClick: true }))).toBe(true);
  });

  it('is true with row selection', () => {
    expect(isSmzTableRowInteractive(state({}, { isEnabled: true }))).toBe(true);
  });
});
