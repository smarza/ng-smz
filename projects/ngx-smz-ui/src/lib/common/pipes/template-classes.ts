import { SmzBreakpoints, SmzColumns, SmzTemplate } from '../models/templates';

/** Como traduzir `row: N`: `span` numa grade de 12 colunas (`col-span-N`) ou `width` em fracao do pai (`w-N/12`). */
export type SmzTemplateClassVariant = 'span' | 'width';

const ORDER: Array<keyof SmzTemplate> = ['extraSmall', 'small', 'medium', 'large', 'extraLarge'];

declare const ngDevMode: boolean | undefined;
const warned = new Set<string>();

/**
 * Classes de layout de um template responsivo. Funcao pura (sem Angular) para ser testavel em vitest.
 *
 * - `span`  (padrao): filhos de `grid grid-cols-12` -> `col-span-N`, `sm:col-span-N`, ...
 *   Sem `extraSmall` valido, a base e `col-span-12` (o item ocupa a linha inteira ate o primeiro breakpoint declarado).
 * - `width`: elementos fora de uma grade (o proprio dialog, filho flex da mascara) -> `w-N/12` (`w-full` para 12).
 *
 * `row` e tipado como `SmzColumns`, mas layouts persistidos (JSON/API) ainda chegam como `'col-N'`/`'N'`: sao
 * normalizados em runtime; `'col'`/`'col-auto'` valem 12 (o que o legado fazia na pratica); valor invalido e
 * descartado com aviso em dev, nunca vira `col-span-NaN`.
 *
 * As classes sao montadas em runtime, por isso o preset do ui-kit as publica em `safelist`.
 */
export function SetTemplateClasses(template: SmzTemplate | null | undefined, properties: string[] = ['row'], variant: SmzTemplateClassVariant = 'span'): string {
  if (!properties.includes('row')) {
    return '';
  }
  if (template == null) {
    return variant === 'span' ? 'col-span-12' : ''; // sem template, o item ocupa a linha (equivale ao `col` legado numa grade)
  }

  const classes: string[] = [];
  for (const breakpoint of ORDER) {
    const raw = (template[breakpoint] as { row?: unknown } | undefined)?.row;
    if (raw == null) {
      continue;
    }
    const columns = normalizeColumns(raw);
    if (columns == null) {
      warnOnce(`SetTemplateClasses: valor de row invalido em ${breakpoint}: ${JSON.stringify(raw)} (esperado 1 a 12); breakpoint ignorado.`);
      continue;
    }
    classes.push(`${SmzBreakpoints.Tags[breakpoint]}${columnsClass(columns, variant)}`);
  }

  if (variant === 'span' && !classes.some((cls) => cls.startsWith('col-span-'))) {
    classes.unshift('col-span-12');
  }

  return classes.join(' ');
}

/** `12`, `'12'`, `'col-12'` -> 12; `'col'`/`'col-auto'` -> 12; fora de 1..12 e limitado; nao numerico -> null. */
export function normalizeColumns(value: unknown): SmzColumns | null {
  if (typeof value === 'string') {
    const text = value.trim();
    if (text === 'col' || text === 'col-auto') return 12;
    const match = /^(?:col-)?(\d{1,2})$/.exec(text);
    if (!match) return null;
    value = Number(match[1]);
  }
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  return Math.min(12, Math.max(1, Math.round(value))) as SmzColumns;
}

function columnsClass(columns: SmzColumns, variant: SmzTemplateClassVariant): string {
  if (variant === 'width') {
    return columns === 12 ? 'w-full' : `w-${columns}/12`;
  }
  return `col-span-${columns}`;
}

function warnOnce(message: string): void {
  const dev = typeof ngDevMode === 'undefined' || !!ngDevMode;
  if (!dev || warned.has(message)) return;
  warned.add(message);
  // eslint-disable-next-line no-console -- dev-only diagnostic, guarded by ngDevMode above
  console.warn(message);
}
