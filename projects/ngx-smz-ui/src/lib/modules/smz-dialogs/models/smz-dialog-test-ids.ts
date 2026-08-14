/**
 * Builds a hierarchical `data-testid` from a dialog root id and an optional suffix.
 * Returns `null` when the root is missing so templates omit the attribute.
 */
export function buildSmzDialogTestId(root: string | undefined | null, suffix?: string): string | null {
  const trimmedRoot = root?.trim();

  if (trimmedRoot == null || trimmedRoot === '') {
    return null;
  }

  if (suffix == null || suffix.trim() === '') {
    return trimmedRoot;
  }

  return `${trimmedRoot}-${suffix.trim()}`;
}

/**
 * Turns a custom button label into a stable suffix (`CLOSE IF VALID` → `close-if-valid`).
 */
export function slugSmzDialogTestIdKey(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildSmzDialogCustomButtonTestId(
  root: string | undefined | null,
  button: { testId?: string; name: string },
): string | null {
  const explicitKey = button.testId?.trim();
  const key = explicitKey != null && explicitKey !== ''
    ? explicitKey
    : slugSmzDialogTestIdKey(button.name);

  if (key === '') {
    return null;
  }

  return buildSmzDialogTestId(root, `custom-${key}`);
}

export function buildSmzDialogTopbarButtonTestId(
  root: string | undefined | null,
  button: { testId?: string },
  index: number,
): string | null {
  const explicitKey = button.testId?.trim();
  const key = explicitKey != null && explicitKey !== ''
    ? explicitKey
    : String(index);

  return buildSmzDialogTestId(root, `topbar-${key}`);
}
