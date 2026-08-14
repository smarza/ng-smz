/**
 * Builds a hierarchical `data-testid` from a table root id and an optional suffix.
 * Returns `null` when the root is missing so templates omit the attribute.
 */
export function buildSmzTableTestId(root: string | undefined | null, suffix?: string): string | null {
  const trimmedRoot = root?.trim();

  if (trimmedRoot == null || trimmedRoot === '') {
    return null;
  }

  if (suffix == null || suffix.trim() === '') {
    return trimmedRoot;
  }

  return `${trimmedRoot}-${suffix.trim()}`;
}

export function slugSmzTableTestIdKey(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function resolveSmzTableRowId(item: { id?: unknown } | null | undefined, rowIndex: number): string {
  if (item?.id != null && item.id !== '') {
    return String(item.id);
  }

  return String(rowIndex);
}
