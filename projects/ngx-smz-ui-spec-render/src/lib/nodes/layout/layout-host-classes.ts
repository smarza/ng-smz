/**
 * Tailwind layout classes for MVP catalog nodes (T014).
 * Centralized so the main template stays readable.
 */
export const smzJsonPageHostClass = 'smz-json-page bg-slate-50 text-slate-900';

export const smzJsonCenteredContainerHostClass = 'smz-json-centered-container flex min-h-screen items-center justify-center p-4';

export const smzJsonStackHostClass = 'smz-json-stack flex flex-col gap-4';

export const smzJsonRowHostClass = 'smz-json-row flex flex-row flex-wrap';

export const smzJsonCardHostClass =
  'smz-json-card w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm';

export const smzJsonCardWideHostClass =
  'smz-json-card smz-json-card--lg w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm';

/**
 * Horizontal placement of a width-capped Card within its parent (block flow).
 * Omission or `start` keeps default alignment; `center` applies Tailwind `mx-auto`.
 */
export function smzJsonCardHorizontalAlignClass(horizontalAlign: unknown): string {
  if (horizontalAlign === 'center') {
    return 'mx-auto';
  }

  return '';
}

export const smzJsonHeadingHostClass = 'smz-json-heading mb-6';

/**
 * Text alignment for Heading block title and subtitle.
 * Omission or `start` keeps default; `center` applies Tailwind `text-center`.
 */
export function smzJsonHeadingTextAlignClass(textAlign: unknown): string {
  if (textAlign === 'center') {
    return 'text-center';
  }

  return '';
}

export const smzJsonTextBodyClass = 'smz-json-text text-sm text-slate-700';

export const smzJsonTextMutedClass = 'smz-json-text text-sm text-slate-500';

export const smzJsonTextEmphasisClass = 'smz-json-text text-sm font-medium text-slate-900';

export const smzJsonTextDangerClass = 'smz-json-text text-sm text-rose-800';

export const smzJsonTextMetaClass = 'smz-json-text text-xs text-slate-400';

/** @deprecated Prefer granular variant classes; kept as default body styling alias. */
export const smzJsonTextHostClass = smzJsonTextBodyClass;

/**
 * Tailwind utility classes for {@link smz.tag} tone (semantic color chips).
 */
export function smzJsonTagToneClassList(tone: unknown): string {
  const base =
    'smz-json-tag inline-flex max-w-full items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium';

  switch (tone) {
  case 'info': {
    return `${base} border-sky-200 bg-sky-50 text-sky-900`;
  }
  case 'warning': {
    return `${base} border-amber-200 bg-amber-50 text-amber-950`;
  }
  case 'danger': {
    return `${base} border-rose-200 bg-rose-50 text-rose-950`;
  }
  case 'success': {
    return `${base} border-emerald-200 bg-emerald-50 text-emerald-950`;
  }
  case 'neutral':
  default: {
    return `${base} border-slate-200 bg-slate-50 text-slate-800`;
  }
  }
}

export function smzJsonRowGapClass(gap: unknown): string {
  if (gap === 'lg') {
    return 'gap-4';
  }

  if (gap === 'md') {
    return 'gap-3';
  }

  return 'gap-2';
}

export function smzJsonRowAlignClass(align: unknown): string {
  if (align === 'stretch') {
    return 'items-stretch';
  }

  if (align === 'center') {
    return 'items-center';
  }

  return 'items-start';
}
