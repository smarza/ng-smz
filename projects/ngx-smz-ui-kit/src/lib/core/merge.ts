import { HostAttributeToken, inject } from '@angular/core';

/**
 * Mini "tailwind-merge": resolve conflitos entre as classes base de um componente e as classes que o
 * consumidor passou (padding, altura, arredondamento, gap). Considera apenas tokens sem variante (sem ":").
 * O Tailwind nao garante a ordem entre `px-3` e `px-control-x`, entao a resolucao precisa ser explicita.
 */
const SINGLE_GROUPS: Array<{ name: string; test: RegExp }> = [
  { name: 'h', test: /^h-/ },
  { name: 'min-h', test: /^min-h-/ },
  { name: 'rounded', test: /^rounded(-|$)/ },
  { name: 'gap', test: /^gap-/ },
];

function tokensOf(value: string | null | undefined): string[] {
  return (value ?? '').split(/\s+/).filter(Boolean);
}

/**
 * Utilitario de padding de verdade (`p-4`, `px-[3px]`, `pl-px`, `px-input-x`, `px-ui-button-md-x`), e nao uma classe qualquer que
 * so comeca com "p-" (`p-col-12`, `p-column-filter`, ...), que nao pode remover o padding base do componente.
 */
const PADDING_UTILITY = /^p([xytblrse]?)-(?:\d|\[|px$|auto$|input-|control-|ui-)/;

function isPadding(token: string, sides: string[]): boolean {
  const match = PADDING_UTILITY.exec(token);
  return match !== null && sides.includes(`p${match[1]}`);
}

function hasPadding(tokens: string[], sides: string[]): boolean {
  return tokens.some((token) => isPadding(token, sides));
}

/** Resolve o padding de um eixo (x ou y) quando o consumidor sobrescreve so um lado. */
function resolveAxis(token: string, axis: 'x' | 'y', extra: string[]): string | null | undefined {
  const all = hasPadding(extra, ['p']);
  const both = hasPadding(extra, [`p${axis}`]);
  const sides = axis === 'x' ? ['pl', 'ps'] : ['pt'];
  const otherSides = axis === 'x' ? ['pr', 'pe'] : ['pb'];
  const first = hasPadding(extra, sides);
  const second = hasPadding(extra, otherSides);
  const value = token.slice(3);

  if (all || both || (first && second)) return null;
  if (first) return `${axis === 'x' ? 'pr' : 'pb'}-${value}`;
  if (second) return `${axis === 'x' ? 'pl' : 'pt'}-${value}`;
  return undefined;
}

export function smzMergeClasses(base: string, overrides: string | null | undefined): string {
  const extra = tokensOf(overrides).filter((token) => !token.includes(':'));
  const allExtra = tokensOf(overrides);
  if (allExtra.length === 0) return base;

  const kept: string[] = [];
  for (const token of tokensOf(base)) {
    if (token.includes(':') || token.startsWith('!')) {
      kept.push(token);
      continue;
    }

    if (token.startsWith('px-') || token.startsWith('py-')) {
      const resolved = resolveAxis(token, token.startsWith('px-') ? 'x' : 'y', extra);
      if (resolved === undefined) kept.push(token);
      else if (resolved !== null) kept.push(resolved);
      continue;
    }

    const group = SINGLE_GROUPS.find((entry) => entry.test.test(token));
    if (group && extra.some((candidate) => group.test.test(candidate))) continue;
    kept.push(token);
  }

  return [...kept, ...allExtra].join(' ');
}

/** Le a classe estatica do elemento hospedeiro (`class="..."`), para mescla-la com as classes do componente. */
export function smzStaticHostClass(): string {
  return inject(new HostAttributeToken('class'), { optional: true }) ?? '';
}
