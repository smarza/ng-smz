/** Direção de um movimento do `ui-order-list`. */
export type SmzOrderListMoveAction = 'top' | 'up' | 'down' | 'bottom';

/** O que uma tecla faz no `ui-order-list`. */
export type SmzOrderListKeyCommand =
  | { kind: 'move'; action: SmzOrderListMoveAction }
  | { kind: 'focus'; target: 'previous' | 'next' | 'first' | 'last' }
  | { kind: 'toggle' };

/** Tecla pressionada, só o que o `ui-order-list` lê do `KeyboardEvent`. */
export interface SmzOrderListKey {
  key: string;
  altKey?: boolean;
}

/**
 * Traduz uma tecla em comando. Setas e Home/End movem o foco; com Alt, movem os itens selecionados
 * (Alt+setas um passo, Alt+Home/End para o topo/fim). Espaço e Enter alternam a seleção do item com foco.
 */
export function smzOrderListKeyCommand(event: SmzOrderListKey): SmzOrderListKeyCommand | null {
  const alt = event.altKey === true;
  switch (event.key) {
  case 'ArrowUp':
    return alt ? { kind: 'move', action: 'up' } : { kind: 'focus', target: 'previous' };
  case 'ArrowDown':
    return alt ? { kind: 'move', action: 'down' } : { kind: 'focus', target: 'next' };
  case 'Home':
    return alt ? { kind: 'move', action: 'top' } : { kind: 'focus', target: 'first' };
  case 'End':
    return alt ? { kind: 'move', action: 'bottom' } : { kind: 'focus', target: 'last' };
  case ' ':
  case 'Enter':
    return alt ? null : { kind: 'toggle' };
  default:
    return null;
  }
}

/**
 * Move os itens `selected` de `items` na direção pedida, alterando `items` no lugar.
 * Itens selecionados mantêm a ordem relativa entre si; os que já estão no limite ficam onde estão.
 * Devolve `true` quando a ordem mudou.
 */
export function smzOrderListMove<T>(items: T[], selected: readonly T[], action: SmzOrderListMoveAction, equals: (a: T, b: T) => boolean = Object.is): boolean {
  const isSelected = (item: T): boolean => selected.some((entry) => equals(entry, item));
  const before = [...items];

  if (action === 'top' || action === 'bottom') {
    const chosen = items.filter(isSelected);
    if (chosen.length === 0) return false;
    const rest = items.filter((item) => !isSelected(item));
    items.splice(0, items.length, ...(action === 'top' ? [...chosen, ...rest] : [...rest, ...chosen]));
  }
  else if (action === 'up') {
    for (let index = 1; index < items.length; index++) {
      if (isSelected(items[index]) && !isSelected(items[index - 1])) swap(items, index, index - 1);
    }
  }
  else {
    for (let index = items.length - 2; index >= 0; index--) {
      if (isSelected(items[index]) && !isSelected(items[index + 1])) swap(items, index, index + 1);
    }
  }

  return items.some((item, index) => !Object.is(item, before[index]));
}

/** Move um item de `from` para `to` no lugar (arrastar e soltar). Devolve `true` quando a ordem mudou. */
export function smzOrderListMoveIndex<T>(items: T[], from: number, to: number): boolean {
  const last = items.length - 1;
  const source = Math.max(0, Math.min(from, last));
  const target = Math.max(0, Math.min(to, last));
  if (items.length === 0 || source === target) return false;
  const [item] = items.splice(source, 1);
  items.splice(target, 0, item);

  return true;
}

function swap<T>(items: T[], a: number, b: number): void {
  const temp = items[a];
  items[a] = items[b];
  items[b] = temp;
}
