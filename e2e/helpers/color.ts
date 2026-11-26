/**
 * Lê uma cor computada pelo navegador e devolve `[r, g, b, a]` com canais de 0 a 255 e alfa de 0 a 1 (ausente = opaco).
 *
 * O Chromium serializa de dois jeitos: `rgb(37, 99, 235)` / `rgba(…, 0.5)` para cores declaradas em `rgb()`, e
 * `color(srgb 0.145 0.388 0.922 / 0.5)` para o resultado de `color-mix`, que é como os utilitários `ui-*` aplicam
 * as cores do tema (ng-smz#89).
 */
export function parseCssColor(css: string): number[] {
  const numbers = (css.match(/[\d.]+(?:e-?\d+)?/g) ?? []).map(Number);
  if (!css.trim().startsWith('color(')) return numbers;
  const [r, g, b, alpha] = numbers;

  return [r, g, b].map((value) => Math.round(value * 255)).concat(alpha == null ? [] : [alpha]);
}
