import { describe, expect, it } from 'vitest';
import { SmzOrderListKey, SmzOrderListMoveAction, smzOrderListKeyCommand, smzOrderListMove, smzOrderListMoveIndex } from './order-list.utils';

const letters = (): string[] => ['a', 'b', 'c', 'd', 'e'];

/** Reproduz o caminho do teclado no componente: tecla -> comando -> movimento da seleção. */
function pressMove(items: string[], selected: string[], key: SmzOrderListKey): boolean {
  const command = smzOrderListKeyCommand(key);
  if (command?.kind !== 'move') return false;

  return smzOrderListMove(items, selected, command.action);
}

describe('smzOrderListMove (botões)', () => {
  const cases: [SmzOrderListMoveAction, string[], string[]][] = [
    ['up', ['c'], ['a', 'c', 'b', 'd', 'e']],
    ['down', ['c'], ['a', 'b', 'd', 'c', 'e']],
    ['top', ['c'], ['c', 'a', 'b', 'd', 'e']],
    ['bottom', ['c'], ['a', 'b', 'd', 'e', 'c']],
    ['up', ['b', 'd'], ['b', 'a', 'd', 'c', 'e']],
    ['down', ['b', 'd'], ['a', 'c', 'b', 'e', 'd']],
    ['top', ['d', 'b'], ['b', 'd', 'a', 'c', 'e']],
    ['bottom', ['b', 'd'], ['a', 'c', 'e', 'b', 'd']],
  ];

  it.each(cases)('%s com %j selecionados', (action, selected, expected) => {
    const items = letters();

    expect(smzOrderListMove(items, selected, action)).toBe(true);
    expect(items).toEqual(expected);
  });

  it('reordena o array recebido no lugar', () => {
    const items = letters();
    const same = items;
    smzOrderListMove(items, ['e'], 'top');

    expect(same).toBe(items);
    expect(same[0]).toBe('e');
  });

  it('não muda nada quando a seleção já está no limite', () => {
    const items = letters();

    expect(smzOrderListMove(items, ['a', 'b'], 'up')).toBe(false);
    expect(smzOrderListMove(items, ['a', 'b'], 'top')).toBe(false);
    expect(smzOrderListMove(items, ['e'], 'down')).toBe(false);
    expect(smzOrderListMove(items, [], 'down')).toBe(false);
    expect(items).toEqual(letters());
  });

  it('um item no limite não impede o outro selecionado de andar', () => {
    const items = letters();
    smzOrderListMove(items, ['a', 'c'], 'up');

    expect(items).toEqual(['a', 'c', 'b', 'd', 'e']);
  });

  it('compara pela função informada (dataKey)', () => {
    const items = [{ id: 1 }, { id: 2 }, { id: 3 }];
    smzOrderListMove(items, [{ id: 3 }], 'top', (a, b) => a.id === b.id);

    expect(items.map((item) => item.id)).toEqual([3, 1, 2]);
  });
});

describe('smzOrderListMoveIndex (arrastar e soltar)', () => {
  it('move um item de uma posição para outra', () => {
    const items = letters();

    expect(smzOrderListMoveIndex(items, 0, 3)).toBe(true);
    expect(items).toEqual(['b', 'c', 'd', 'a', 'e']);
  });

  it('soltar no mesmo lugar não muda nada', () => {
    const items = letters();

    expect(smzOrderListMoveIndex(items, 2, 2)).toBe(false);
    expect(items).toEqual(letters());
  });
});

describe('teclado', () => {
  it('setas, Home e End sem Alt movem o foco', () => {
    expect(smzOrderListKeyCommand({ key: 'ArrowUp' })).toEqual({ kind: 'focus', target: 'previous' });
    expect(smzOrderListKeyCommand({ key: 'ArrowDown' })).toEqual({ kind: 'focus', target: 'next' });
    expect(smzOrderListKeyCommand({ key: 'Home' })).toEqual({ kind: 'focus', target: 'first' });
    expect(smzOrderListKeyCommand({ key: 'End' })).toEqual({ kind: 'focus', target: 'last' });
  });

  it('Espaço e Enter alternam a seleção; outras teclas não fazem nada', () => {
    expect(smzOrderListKeyCommand({ key: ' ' })).toEqual({ kind: 'toggle' });
    expect(smzOrderListKeyCommand({ key: 'Enter' })).toEqual({ kind: 'toggle' });
    expect(smzOrderListKeyCommand({ key: 'a' })).toBeNull();
    expect(smzOrderListKeyCommand({ key: 'Tab' })).toBeNull();
  });

  it('Alt+setas move a seleção um passo', () => {
    const items = letters();

    expect(pressMove(items, ['c'], { key: 'ArrowUp', altKey: true })).toBe(true);
    expect(items).toEqual(['a', 'c', 'b', 'd', 'e']);
    expect(pressMove(items, ['c'], { key: 'ArrowDown', altKey: true })).toBe(true);
    expect(pressMove(items, ['c'], { key: 'ArrowDown', altKey: true })).toBe(true);
    expect(items).toEqual(['a', 'b', 'd', 'c', 'e']);
  });

  it('Alt+Home e Alt+End levam a seleção ao topo e ao fim', () => {
    const items = letters();

    pressMove(items, ['d'], { key: 'Home', altKey: true });
    expect(items).toEqual(['d', 'a', 'b', 'c', 'e']);
    pressMove(items, ['a'], { key: 'End', altKey: true });
    expect(items).toEqual(['d', 'b', 'c', 'e', 'a']);
  });

  it('seta sem Alt não reordena', () => {
    const items = letters();

    expect(pressMove(items, ['c'], { key: 'ArrowUp' })).toBe(false);
    expect(items).toEqual(letters());
  });
});
