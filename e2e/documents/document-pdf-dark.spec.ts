import { readFile } from 'node:fs/promises';
import { expect, Page, test } from '@playwright/test';
import { seedThemeMode, ThemeMode } from '../helpers/theme';

/**
 * O PDF do `smz-ui-document` é papel: sai igual com o app em claro e em escuro (smarza/ng-smz#175).
 * Passa pelo html2canvas de verdade, que copia inline o estilo calculado da página para tudo o que está dentro de um
 * elemento com hífen na tag (`smz-document-table`), antes do `onclone`.
 */
type Renderer = 'html2pdf' | 'jspdf';

interface NgDebug {
  getComponent: <T>(target: Element) => T;
  applyChanges: (component: unknown) => void;
}

interface DocumentTable {
  data: { content: { color?: string } };
}

interface ExportResult {
  /** Cor do texto da célula na tela. */
  cellColor: string;
  pdf: string;
  /** Quadros pintados durante a exportação, e quantos deles sem o modo da página. */
  frames: number;
  wrongFrames: number;
  transitions: number;
}

async function exportPdf(page: Page, mode: ThemeMode, renderer: Renderer): Promise<ExportResult> {
  await seedThemeMode(page, mode);
  await page.goto('/design-system/gallery/smz-documents');
  const viewer = page.locator('smz-ui-document').first();
  const cell = viewer.locator('smz-document-table td').first();
  await cell.waitFor();
  await expect(page.locator('html')).toHaveClass(mode === 'dark' ? /app-dark/ : /^(?!.*app-dark)/);

  // O demos é servido em configuração development, que expõe `ng`: troca o renderer e a cor do texto das células sem
  // criar outra cena na galeria. O padrão da tabela é preto literal; o defeito aparece com uma cor que acompanha o modo,
  // a mesma coisa que `setTextColor(undefined, 'var(--smz-fg)')` no builder da tabela.
  await viewer.evaluate((element, name) => {
    const debug = (window as unknown as { ng: NgDebug }).ng;
    debug.getComponent<{ state: { renderer: string } }>(element).state.renderer = name;
    const table = debug.getComponent<DocumentTable>(element.querySelector('smz-document-table') as Element);
    table.data.content.color = 'var(--smz-fg)';
    debug.applyChanges(table);
  }, renderer);
  const cellColor = await cell.evaluate((element) => getComputedStyle(element).color);

  await page.evaluate(() => {
    const root = document.documentElement;
    const initial = root.className;
    const probe = { frames: 0, wrongFrames: 0, transitions: 0 };
    (window as unknown as { smzProbe: typeof probe }).smzProbe = probe;
    const frame = (): void => {
      probe.frames++;
      if (root.className !== initial) probe.wrongFrames++;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    // Só o conteúdo do documento: o botão clicado e o bloqueio de tela têm transições próprias.
    document.addEventListener('transitionrun', (event) => {
      if ((event.target as Element).closest('smz-ui-document td, .demos-sidebar, .demos-header')) probe.transitions++;
    });
  });

  const download = page.waitForEvent('download');
  await viewer.getByRole('button').last().click();
  const content = await readFile(await (await download).path(), 'latin1');
  const measured = await page.evaluate(() => (window as unknown as { smzProbe: Omit<ExportResult, 'pdf' | 'cellColor'> }).smzProbe);

  return { ...measured, cellColor, pdf: content.replace(/\/CreationDate \([^)]*\)/g, '').replace(/\/ID \[[^\]]*\]/g, '') };
}

for (const renderer of ['html2pdf', 'jspdf'] as const) {
  test(`${renderer}: PDF igual em claro e em escuro, sem piscar a tela`, async ({ browser }) => {
    const results: Record<ThemeMode, ExportResult> = {} as Record<ThemeMode, ExportResult>;
    for (const mode of ['light', 'dark'] as const) {
      const context = await browser.newContext({ baseURL: test.info().project.use.baseURL, acceptDownloads: true });
      const page = await context.newPage();
      results[mode] = await exportPdf(page, mode, renderer);
      await expect(page.locator('html')).toHaveClass(mode === 'dark' ? /app-dark/ : /^(?!.*app-dark)/);
      await context.close();
    }

    expect(results.dark.cellColor, 'a cor da célula acompanha o modo na tela').not.toBe(results.light.cellColor);
    expect(results.light.pdf.length).toBeGreaterThan(5_000);
    // Comparação booleana: o diff de dois PDFs no relatório não ajuda ninguém.
    expect(results.dark.pdf === results.light.pdf, 'PDF do escuro igual ao do claro').toBe(true);
    expect(results.dark.frames).toBeGreaterThan(0);
    expect(results.dark.wrongFrames).toBe(0);
    expect(results.dark.transitions).toBe(0);
  });
}
