/**
 * Numero de colunas (1 a 12) que um campo, grupo, feature ou dialog ocupa num breakpoint.
 * Independente de framework de CSS: a lib traduz para `col-span-N` (grade de 12) ou `w-N/12` (largura do dialog).
 */
export type SmzColumns = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface SmzTemplate
{
    extraSmall?: SmzResponsive;
    small?: SmzResponsive;
    medium?: SmzResponsive;
    large?: SmzResponsive;
    extraLarge?: SmzResponsive;
}

export interface SmzResponsive
{
    /** Colunas ocupadas neste breakpoint (1 a 12). Breaking em 21.10: antes era a string `'col-N'`. */
    row?: SmzColumns;
}

export namespace SmzBreakpoints
{
    export const Breakpoint =
    {
      EXTRA_SMALL: 'extraSmall',
      SMALL: 'small',
      MEDIUM: 'medium',
      LARGE: 'large',
      EXTRA_LARGE: 'extraLarge',
    };

    /** Prefixos de variante do Tailwind; os limites (576/768/992/1200px) sao os `screens` do preset. */
    export const Tags =
    {
      [Breakpoint.EXTRA_SMALL]: '',
      [Breakpoint.SMALL]: 'sm:',
      [Breakpoint.MEDIUM]: 'md:',
      [Breakpoint.LARGE]: 'lg:',
      [Breakpoint.EXTRA_LARGE]: 'xl:',
    };
}
