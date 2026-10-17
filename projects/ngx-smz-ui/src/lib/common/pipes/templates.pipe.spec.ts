import { describe, expect, it } from 'vitest';
import { SmzBreakpoints, SmzTemplate } from '../models/templates';
import { SetTemplateClasses } from './template-classes';

/**
 * Contrato de classes geradas pelo template responsivo (ng-smz#27).
 * Cobre todos os breakpoints x 1..12 colunas, alinhamentos e combinacoes, para a mudanca de API de ng-smz#28
 * (row: 'col-N' -> row: N) ser verificada de forma exaustiva.
 */

type Breakpoint = keyof SmzTemplate;
const BREAKPOINTS: Array<{ key: Breakpoint; prefix: string }> = [
  { key: 'extraSmall', prefix: '' },
  { key: 'small', prefix: 'sm:' },
  { key: 'medium', prefix: 'md:' },
  { key: 'large', prefix: 'lg:' },
  { key: 'extraLarge', prefix: 'xl:' },
];
const COLUMNS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

const tokens = (value: string): string[] => value.split(/\s+/).filter(Boolean);

describe('SetTemplateClasses', () => {
  it('devolve vazio sem template', () => {
    expect(SetTemplateClasses(null as unknown as SmzTemplate, ['row'])).toBe('');
    expect(tokens(SetTemplateClasses({}, ['row']))).toEqual([]);
  });

  it('ignora breakpoints sem configuracao e propriedades ausentes', () => {
    expect(tokens(SetTemplateClasses({ extraSmall: undefined, large: {} }, ['row']))).toEqual([]);
    expect(tokens(SetTemplateClasses({ extraSmall: { row: 'col-6' } }, ['verticalAlignment']))).toEqual([]);
  });

  describe.each(BREAKPOINTS)('breakpoint $key', ({ key, prefix }) => {
    it.each(COLUMNS)('row de %i colunas', (columns) => {
      const template: SmzTemplate = { [key]: { row: `col-${columns}` } } as SmzTemplate;
      expect(tokens(SetTemplateClasses(template, ['row']))).toEqual([`${prefix}col-${columns}`]);
    });

    it('alinhamentos: hoje geram classes inertes (bug historico, ver ng-smz#28)', () => {
      // `ReplacePositions` corta a string inteira ('justify-between'.slice(16) === ''), entao sai `justify-col-`/`items-col-`,
      // que nao existem no Tailwind. Ou seja, horizontalAlignment/verticalAlignment nunca tiveram efeito visual.
      const template: SmzTemplate = { [key]: { verticalAlignment: 'items-center', horizontalAlignment: 'justify-between' } } as SmzTemplate;
      expect(tokens(SetTemplateClasses(template, ['horizontalAlignment', 'verticalAlignment']))).toEqual([
        `justify-${prefix}col-`,
        `items-${prefix}col-`,
      ]);
    });
  });

  it('combina varios breakpoints na ordem do objeto', () => {
    const template: SmzTemplate = { extraSmall: { row: 'col-12' }, large: { row: 'col-6' }, extraLarge: { row: 'col-4' } };
    expect(tokens(SetTemplateClasses(template, ['row']))).toEqual(['col-12', 'lg:col-6', 'xl:col-4']);
  });

  it('so emite as propriedades pedidas', () => {
    const template: SmzTemplate = { extraSmall: { row: 'col-6', verticalAlignment: 'items-end', horizontalAlignment: 'justify-end' } };
    expect(tokens(SetTemplateClasses(template, ['row']))).toEqual(['col-6']);
    expect(tokens(SetTemplateClasses(template, ['verticalAlignment']))).toEqual(['items-col-']);
  });

  it('mantem as tags de breakpoint alinhadas com o Tailwind (sm/md/lg/xl)', () => {
    expect(SmzBreakpoints.Tags).toEqual({ extraSmall: '', small: 'sm:', medium: 'md:', large: 'lg:', extraLarge: 'xl:' });
  });
});
