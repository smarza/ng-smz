import { describe, expect, it } from 'vitest';
import { SmzBreakpoints, SmzColumns, SmzTemplate } from '../models/templates';
import { SetTemplateClasses, normalizeColumns } from './template-classes';

/**
 * Contrato de classes geradas pelo template responsivo (ng-smz#27/#28).
 * `row: N` (1 a 12) vira `col-span-N` (grade de 12) ou `w-N/12` (largura do dialog), com prefixo por breakpoint.
 */

type Breakpoint = keyof SmzTemplate;
const BREAKPOINTS: Array<{ key: Breakpoint; prefix: string }> = [
  { key: 'extraSmall', prefix: '' },
  { key: 'small', prefix: 'sm:' },
  { key: 'medium', prefix: 'md:' },
  { key: 'large', prefix: 'lg:' },
  { key: 'extraLarge', prefix: 'xl:' },
];
const COLUMNS: SmzColumns[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const tokens = (value: string): string[] => value.split(/\s+/).filter(Boolean);

describe('SetTemplateClasses', () => {
  it('sem template: base col-span-12 na grade, nada na variante width; sem a propriedade row: vazio', () => {
    expect(SetTemplateClasses(null, ['row'])).toBe('col-span-12');
    expect(SetTemplateClasses(undefined, ['row'])).toBe('col-span-12');
    expect(SetTemplateClasses(null, ['row'], 'width')).toBe('');
    expect(tokens(SetTemplateClasses({}, ['row']))).toEqual(['col-span-12']);
    expect(tokens(SetTemplateClasses({ extraSmall: { row: 6 } }, ['outra']))).toEqual([]);
  });

  it('ignora breakpoints sem configuracao', () => {
    expect(tokens(SetTemplateClasses({ extraSmall: undefined, large: {} }, ['row']))).toEqual(['col-span-12']);
    expect(tokens(SetTemplateClasses({ extraSmall: undefined, large: {} }, ['row'], 'width'))).toEqual([]);
  });

  describe.each(BREAKPOINTS)('breakpoint $key', ({ key, prefix }) => {
    it.each(COLUMNS)('row %i -> col-span', (columns) => {
      const template: SmzTemplate = { [key]: { row: columns } };
      const expected = key === 'extraSmall' ? [`col-span-${columns}`] : ['col-span-12', `${prefix}col-span-${columns}`];
      expect(tokens(SetTemplateClasses(template, ['row']))).toEqual(expected);
    });

    it.each(COLUMNS)('row %i -> largura (dialog)', (columns) => {
      const template: SmzTemplate = { [key]: { row: columns } };
      const expected = columns === 12 ? `${prefix}w-full` : `${prefix}w-${columns}/12`;
      expect(tokens(SetTemplateClasses(template, ['row'], 'width'))).toEqual([expected]);
    });
  });

  it('combina varios breakpoints sempre na ordem mobile-first, independente da ordem do objeto', () => {
    const template: SmzTemplate = { extraLarge: { row: 4 }, extraSmall: { row: 12 }, large: { row: 6 } };
    expect(tokens(SetTemplateClasses(template, ['row']))).toEqual(['col-span-12', 'lg:col-span-6', 'xl:col-span-4']);
    expect(tokens(SetTemplateClasses({ large: { row: 6 } }, ['row']))).toEqual(['col-span-12', 'lg:col-span-6']);
    expect(tokens(SetTemplateClasses(template, ['row'], 'width'))).toEqual(['w-full', 'lg:w-6/12', 'xl:w-4/12']);
  });

  it('limita valores fora de 1..12 vindos de JSON/configs antigas', () => {
    expect(SetTemplateClasses({ extraSmall: { row: 0 as SmzColumns } }, ['row'])).toBe('col-span-1');
    expect(SetTemplateClasses({ extraSmall: { row: 15 as SmzColumns } }, ['row'])).toBe('col-span-12');
  });

  it('normaliza layouts persistidos como string (col-N, N, col, col-auto) e nunca emite NaN', () => {
    const legacy = { medium: { row: 'col-12' }, large: { row: 'col-6' } } as unknown as SmzTemplate;
    expect(tokens(SetTemplateClasses(legacy, ['row']))).toEqual(['col-span-12', 'md:col-span-12', 'lg:col-span-6']);
    expect(tokens(SetTemplateClasses({ extraSmall: { row: '4' } } as unknown as SmzTemplate, ['row']))).toEqual(['col-span-4']);
    expect(tokens(SetTemplateClasses({ extraSmall: { row: 'col' } } as unknown as SmzTemplate, ['row']))).toEqual(['col-span-12']);
    expect(tokens(SetTemplateClasses({ extraSmall: { row: 'col-auto' }, large: { row: 'banana' } } as unknown as SmzTemplate, ['row']))).toEqual(['col-span-12']);
    expect(SetTemplateClasses({ large: { row: 'col-6' } } as unknown as SmzTemplate, ['row'], 'width')).toBe('lg:w-6/12');
    expect(SetTemplateClasses({ extraSmall: { row: NaN as SmzColumns } }, ['row'])).not.toContain('NaN');
  });

  it('normalizeColumns', () => {
    expect([12, '12', 'col-12', 'col', 'col-auto', ' col-3 ', 0, 99, 'x', null, undefined, NaN].map(normalizeColumns)).toEqual([12, 12, 12, 12, 12, 3, 1, 12, null, null, null, null]);
  });

  it('rejeita a API antiga (string) em compilacao', () => {
    // @ts-expect-error row deixou de aceitar 'col-N' em 21.10 (ng-smz#28)
    const legacy: SmzTemplate = { extraSmall: { row: 'col-6' } };
    expect(legacy).toBeDefined();
  });

  it('mantem as tags de breakpoint alinhadas com o Tailwind (sm/md/lg/xl)', () => {
    expect(SmzBreakpoints.Tags).toEqual({ extraSmall: '', small: 'sm:', medium: 'md:', large: 'lg:', extraLarge: 'xl:' });
  });
});
