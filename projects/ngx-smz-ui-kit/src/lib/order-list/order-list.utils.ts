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

/**
 * Posições dos itens selecionados. Com `equals` (há `dataKey`), todo item que casa com a seleção conta.
 * Sem ele, cada entrada da seleção ocupa uma posição só, comparada por identidade: em `['a', 'a']`, selecionar
 * um `'a'` não seleciona o outro. `previous` são as posições guardadas pelo componente; valem enquanto
 * ainda descrevem a mesma seleção.
 */
export function smzOrderListSelectedIndexes<T>(items: readonly T[], selection: readonly T[], equals: ((a: T, b: T) => boolean) | null, previous: readonly number[] | null = null): number[] {
  if (equals) return items.reduce<number[]>((found, item, index) => (selection.some((entry) => equals(entry, item)) ? [...found, index] : found), []);

  if (previous && previous.length === selection.length && previous.every((index, position) => index < items.length && Object.is(items[index], selection[position]))) return [...previous];

  const used = new Set<number>();
  for (const entry of selection) {
    const index = items.findIndex((item, position) => !used.has(position) && Object.is(item, entry));
    if (index >= 0) used.add(index);
  }

  return [...used];
}

/**
 * Move os itens nas posições `selected` na direção pedida, alterando `items` no lugar.
 * Devolve a permutação aplicada (`order[novaPosição] = posiçãoAntiga`) ou `null` quando nada mudou.
 */
export function smzOrderListMoveSelected<T>(items: T[], selected: readonly number[], action: SmzOrderListMoveAction): number[] | null {
  const order = items.map((_, index) => index);
  if (!smzOrderListMove(order, selected, action)) return null;
  const before = [...items];
  items.splice(0, items.length, ...order.map((index) => before[index]));

  return order;
}

/** Posição nova de cada posição antiga, a partir da permutação de `smzOrderListMoveSelected`. */
export function smzOrderListRemap(order: readonly number[], indexes: readonly number[]): number[] {
  return indexes.map((index) => order.indexOf(index));
}
