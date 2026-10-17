import { SmzBreakpoints, SmzColumns, SmzTemplate } from '../models/templates';

/** Como traduzir `row: N`: `span` numa grade de 12 colunas (`col-span-N`) ou `width` em fracao do pai (`w-N/12`). */
export type SmzTemplateClassVariant = 'span' | 'width';

const ORDER: Array<keyof SmzTemplate> = ['extraSmall', 'small', 'medium', 'large', 'extraLarge'];

/**
 * Classes de layout de um template responsivo. Funcao pura (sem Angular) para ser testavel em vitest.
 *
 * - `span`  (padrao): filhos de `grid grid-cols-12` -> `col-span-N`, `sm:col-span-N`, ...
 * - `width`: elementos fora de uma grade (o proprio dialog, filho flex da mascara) -> `w-N/12` (`w-full` para 12).
 *
 * As classes sao montadas em runtime, por isso o preset do ui-kit as publica em `safelist`.
 */
export function SetTemplateClasses(template: SmzTemplate | null | undefined, properties: string[] = ['row'], variant: SmzTemplateClassVariant = 'span'): string {
  if (template == null || !properties.includes('row')) {
    return '';
  }

  const classes: string[] = [];
  for (const breakpoint of ORDER) {
    const columns = template[breakpoint]?.row;
    if (columns == null) {
      continue;
    }
    const prefix = SmzBreakpoints.Tags[breakpoint];
    classes.push(`${prefix}${columnsClass(columns, variant)}`);
  }

  return classes.join(' ');
}

function columnsClass(columns: SmzColumns, variant: SmzTemplateClassVariant): string {
  const value = Math.min(12, Math.max(1, Math.round(Number(columns)))) as SmzColumns;
  if (variant === 'width') {
    return value === 12 ? 'w-full' : `w-${value}/12`;
  }
  return `col-span-${value}`;
}
