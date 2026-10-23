import { SmzContentType } from './content-types';
import { SmzTableColumn, SmzTableFooterAggregate } from './table-column';

/** Reads a (nested, dot separated) field of a row. */
function resolveField(row: unknown, field: string): unknown {
  return field.split('.').reduce<unknown>((current, key) => (current == null ? undefined : (current as Record<string, unknown>)[key]), row);
}

/** Converts a raw cell value to a number. Accepts numbers and numeric strings (dot decimal); anything else is ignored. */
function toNumber(value: unknown): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
}

/** Aggregates numbers. Empty input yields 0 (count, sum, avg) or null (min, max). */
export function aggregateNumbers(values: number[], aggregate: SmzTableFooterAggregate): number | null {
  switch (aggregate) {
  case 'count':
    return values.length;
  case 'avg':
    return values.length === 0 ? 0 : values.reduce((a, b) => a + b, 0) / values.length;
  case 'min':
    return values.length === 0 ? null : Math.min(...values);
  case 'max':
    return values.length === 0 ? null : Math.max(...values);
  case 'sum':
  default:
    return values.reduce((a, b) => a + b, 0);
  }
}

/**
 * Computes the footer value of a column over the given items, or null when the column has no footer total.
 * `count` counts the items; the other aggregates ignore non numeric cells.
 */
export function computeFooterValue(column: Pick<SmzTableColumn, 'field' | 'footer'>, items: unknown[] | null | undefined): number | string | null {
  const footer = column.footer;

  if (footer == null || !footer.isEnabled) {
    return null;
  }

  const rows = items ?? [];

  if (footer.compute != null) {
    return footer.compute(rows);
  }

  const aggregate = footer.aggregate ?? 'sum';

  if (aggregate === 'count') {
    return rows.length;
  }

  const values: number[] = [];

  for (const row of rows) {
    const value = toNumber(resolveField(row, column.field));

    if (value !== null) {
      values.push(value);
    }
  }

  return aggregateNumbers(values, aggregate);
}

/** Default text of a footer value: pt-BR number (2 decimals), `R$ ` prefix for currency columns. */
export function formatFooterValue(column: Pick<SmzTableColumn, 'footer' | 'content'>, value: number | string | null): string {
  if (value === null || value === undefined) {
    return '';
  }

  if (column.footer?.format != null) {
    return column.footer.format(value);
  }

  if (typeof value === 'string') {
    return value;
  }

  const isCurrency = column.content?.type === SmzContentType.CURRENCY;
  const formatted = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);

  return isCurrency ? `R$ ${formatted}` : formatted;
}

/** True when any visible column renders something in the footer. */
export function hasFooter(columns: Pick<SmzTableColumn, 'isVisible' | 'footer'>[] | null | undefined): boolean {
  return (columns ?? []).some(c => c.isVisible !== false && c.footer != null && (c.footer.isEnabled || (c.footer.label ?? '') !== ''));
}
