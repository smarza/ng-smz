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

test('ui-tree-table: sortField/sortOrder iniciais refletem no cabecalho e no icone sem clique', async ({ page }) => {
  await page.goto('/ui-kit-extras');
  const table = page.locator('#tree-table ui-tree-table');
  const nameHeader = table.locator('th', { hasText: 'Nome' });

  await expect(nameHeader).toHaveAttribute('aria-sort', 'descending');
  await expect(nameHeader).toHaveClass(/p-highlight/);
  await expect(nameHeader).toHaveAttribute('data-state', 'sorted');
  await expect(nameHeader.locator('ui-tree-table-sort-icon')).toHaveAttribute('data-sort-dir', '-1');

  // Colunas sem ordenacao ficam neutras.
  await expect(table.locator('th', { hasText: 'Tamanho' })).not.toHaveClass(/p-highlight/);

  // Primeira linha da raiz reflete a ordem inicial (descendente por nome): "Imagens" antes de "Documentos".
  const firstRoot = await table.locator('tbody tr').first().locator('td').nth(1).innerText();
  expect(firstRoot).toContain('Imagens');

  // Clicar alterna para ascendente e atualiza o estado.
  await nameHeader.click();
  await expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');
  await expect(nameHeader.locator('ui-tree-table-sort-icon')).toHaveAttribute('data-sort-dir', '1');
});
