import { expect, test } from '@playwright/test';

test('ui-timeline horizontal alternate: marcadores na mesma linha e conteudo alternando acima/abaixo', async ({ page }) => {
  await page.setViewportSize({ width: 1300, height: 900 });
  await page.goto('/ui-kit-extras');
  const timeline = page.getByTestId('timeline-h');
  await expect(timeline).toBeVisible();

  const markers = await timeline.locator('.tl-marker').evaluateAll((nodes) => nodes.map((node) => Math.round(node.getBoundingClientRect().top)));
  expect(markers).toHaveLength(6);
  expect(new Set(markers).size).toBe(1); // todos os marcadores na mesma altura

  const markerTop = markers[0];
  const contents = await timeline.locator('.tl-content').evaluateAll((nodes) => nodes.map((node) => Math.round(node.getBoundingClientRect().top)));
  // Itens impares (1o, 3o, 5o) abaixo da linha; pares (2o, 4o, 6o) acima.
  contents.forEach((top, index) => {
    if (index % 2 === 0) expect(top).toBeGreaterThan(markerTop);
    else expect(top).toBeLessThan(markerTop);
  });

  // Colunas de largura igual.
  const widths = await timeline.locator('.tl-marker').evaluateAll((nodes) => nodes.map((node) => Math.round((node.closest('.tl-item') as HTMLElement).getBoundingClientRect().width)));
  expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1);

  // Conector continuo: a linha de cada item ocupa a largura toda do marcador ate a borda (sem lacunas entre colunas).
  const gaps = await timeline.locator('.tl-item').evaluateAll((nodes) => nodes.slice(1).map((node, index) => Math.round(node.getBoundingClientRect().left - nodes[index].getBoundingClientRect().right)));
  gaps.forEach((gap) => expect(Math.abs(gap)).toBeLessThanOrEqual(1));
});
