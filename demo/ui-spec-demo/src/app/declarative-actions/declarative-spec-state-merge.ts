function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Deep-clones **`state`** and sets the value at a JSON Pointer–style **`path`** (e.g. `/form/email`).
 */
export function applyJsonPointerStyleStateSet(state: unknown, path: string, value: unknown): Record<string, unknown> {
  const base = isPlainObject(state) ? { ...state } : {};
  const clone = JSON.parse(JSON.stringify(base)) as Record<string, unknown>;
  const parts = path.replace(/^\//, '').split('/').filter((part) => part.length > 0);

  if (parts.length === 0) {
    return isPlainObject(value) ? { ...value } : clone;
  }

  let current: Record<string, unknown> = clone;

  for (let index = 0; index < parts.length - 1; index++) {
    const key = parts[index];
    const next = current[key];

    if (!isPlainObject(next)) {
      current[key] = {};
    }

    current = current[key] as Record<string, unknown>;
  }

  current[parts[parts.length - 1]!] = value as unknown;

  return clone;
}
