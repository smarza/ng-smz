/* eslint-disable @typescript-eslint/typedef -- helpers pequenos com tipos inferidos */
interface ZIndexEntry {
  key: string;
  value: number;
}

let zIndexes: ZIndexEntry[] = [];

function lastEntry(key: string, anyKey: boolean, baseZIndex = 0): ZIndexEntry {
  return [...zIndexes].reverse().find((entry) => (anyKey ? true : entry.key === key)) ?? { key, value: baseZIndex };
}

function generate(key: string, baseZIndex = 999): number {
  const last = lastEntry(key, true, baseZIndex);
  const next = last.value + (last.key === key ? 0 : baseZIndex) + 1;
  zIndexes.push({ key, value: next });
  return next;
}

function read(element: HTMLElement | null | undefined): number {
  return element ? parseInt(element.style.zIndex, 10) || 0 : 0;
}

/**
 * Gerencia a pilha de z-index de overlays (dialogs, menus, popovers).
 * Substitui o `ZIndexUtils` do PrimeNG.
 */
export const SmzZIndex = {
  get: read,
  getCurrent: (key = ''): number => lastEntry(key, true).value,
  set: (key: string, element: HTMLElement | null | undefined, baseZIndex?: number): void => {
    if (element) element.style.zIndex = String(generate(key, baseZIndex));
  },
  clear: (element: HTMLElement | null | undefined): void => {
    if (!element) return;
    const value = read(element);
    zIndexes = zIndexes.filter((entry) => entry.value !== value);
    element.style.zIndex = '';
  },
};
