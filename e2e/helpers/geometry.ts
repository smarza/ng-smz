import fs from 'node:fs';
import path from 'node:path';
import { expect, type Page, type TestInfo } from '@playwright/test';

/**
 * Rede de protecao de geometria do grid (ng-smz#27).
 *
 * Mede os retangulos dos elementos de layout (colunas, contentores, campos, dialogs) e grava um baseline por
 * tela x viewport x plataforma em `e2e/layout/__geometry__/`. Em modo de verificacao, re-mede os MESMOS elementos
 * (localizados pelo caminho no DOM, nao pelas classes, para o baseline continuar valido depois de as classes
 * `grid`/`col-*` serem trocadas) e falha em qualquer desvio: fracao de largura/posicao em relacao ao pai acima
 * de 0,5% ou deslocamento vertical/altura acima de 1px.
 *
 * Atualizar baselines (somente com revisao visual, ver e2e/README.md): `GEOMETRY_UPDATE=1 npx playwright test e2e/layout`.
 */

export const GRID_VIEWPORTS = [375, 576, 768, 992, 1200] as const;
export const VIEWPORT_HEIGHT = 900;

export interface GeometryEntry {
  /** Caminho estavel no DOM (ancora em data-testid/id quando existe). */
  path: string;
  /** Classes de layout no momento da captura (so informativo; a comparacao nao as usa). */
  cls: string;
  /** x e largura como fracao da largura do pai (0..1). */
  fx: number;
  fw: number;
  /** topo relativo ao pai e altura, em px. */
  py: number;
  h: number;
  /** padding horizontal (px): detecta mudanca de gutter. */
  pl: number;
  pr: number;
}

export interface GeometryBaseline {
  viewport: number;
  platform: string;
  entries: GeometryEntry[];
}

const LEGACY_TOKEN = /^(?:sm:|md:|lg:|xl:)?(?:grid|grid-nogutter|col|col-fixed|col-\d{1,2}|col-offset-\d{1,2}|flex-gap-\d)$/;
const FRACTION_TOLERANCE = 0.005;
const PIXEL_TOLERANCE = 1;

/** CSS injetado para capturas deterministicas: sem animacoes/transicoes nem cursor piscando. */
const FREEZE_CSS = '*, *::before, *::after { transition: none !important; animation: none !important; caret-color: transparent !important; scroll-behavior: auto !important; }';

/** O mesmo, sem zerar as transições: para quem mede a duração delas (teste de efeito por token). */
const FREEZE_KEEPING_TRANSITIONS_CSS = '*, *::before, *::after { animation: none !important; caret-color: transparent !important; scroll-behavior: auto !important; }';

export async function prepareDeterministicPage(page: Page, viewport: number, options: { keepTransitions?: boolean } = {}): Promise<void> {
  await page.setViewportSize({ width: viewport, height: VIEWPORT_HEIGHT });
  await page.addStyleTag({ content: options.keepTransitions ? FREEZE_KEEPING_TRANSITIONS_CSS : FREEZE_CSS });
  await page.evaluate(() => (document as Document & { fonts: FontFaceSet }).fonts.ready);
  await page.waitForLoadState('networkidle');
}

/** Caminhos dos elementos de layout presentes na pagina agora (selecao por classes legadas + papeis estaveis). */
async function discoverPaths(page: Page): Promise<string[]> {
  return page.evaluate((tokenSource) => {
    const token = new RegExp(tokenSource);
    const roles = [
      '.input__control__wrapper', 'smz-form-group form', '.smz__group_name', '#dialog-container', '.p-dialog-content',
      '.cdk-overlay-pane [role="dialog"]', 'smz-ui-table', '.smz-paginator', 'smz-table-caption-bar', 'ui-card',
      'smz-layout-topbar, .layout-topbar, .topbar', 'smz-layout-menu, .layout-menu, .layout-sidebar',
    ];
    const set = new Set<Element>();
    for (const element of Array.from(document.body.querySelectorAll<HTMLElement>('*'))) {
      if (Array.from(element.classList).some((cls) => token.test(cls))) set.add(element);
    }
    for (const selector of roles) {
      try { document.querySelectorAll(selector).forEach((element) => set.add(element)); }
      catch { /* seletor invalido para esta pagina */ }
    }
    const pathOf = (element: Element): string => {
      const parts: string[] = [];
      let current: Element | null = element;
      while (current && current !== document.body) {
        // Ancora so em data-testid UNICO: ids repetem-se (um `#password` por formulario) e quebrariam a comparacao.
        const testId = current.getAttribute('data-testid');
        if (testId && document.querySelectorAll(`[data-testid="${testId}"]`).length === 1) { parts.unshift(`[data-testid="${testId}"]`); break; }
        const parent: Element | null = current.parentElement;
        const tag = current.tagName.toLowerCase();
        const tagName = current.tagName;
        const siblings = parent ? Array.from(parent.children).filter((child) => child.tagName === tagName) : [];
        const index = siblings.indexOf(current) + 1;
        parts.unshift(siblings.length > 1 ? `${tag}:nth-of-type(${index})` : tag);
        current = parent;
      }
      return parts.join(' > ');
    };
    const paths = Array.from(set).map(pathOf);
    // Garante unicidade: um caminho que resolve para mais de um elemento nao serve de chave.
    return paths.filter((selector, index) => paths.indexOf(selector) === index && document.querySelectorAll(selector).length === 1);
  }, LEGACY_TOKEN.source);
}

/** Mede os elementos dos caminhos dados; caminhos que nao existem mais sao devolvidos em `missing`. */
async function measurePaths(page: Page, paths: string[]): Promise<{ entries: GeometryEntry[]; missing: string[] }> {
  return page.evaluate((list) => {
    const entries: GeometryEntry[] = [];
    const missing: string[] = [];
    const round = (value: number, digits: number): number => Number(value.toFixed(digits));
    for (const selector of list) {
      let element: HTMLElement | null = null;
      try { element = document.querySelector<HTMLElement>(selector); }
      catch { element = null; }
      if (!element) { missing.push(selector); continue; }
      const rect = element.getBoundingClientRect();
      const parent = element.parentElement ?? document.body;
      const parentRect = parent.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue; // oculto: nao entra na geometria
      const style = getComputedStyle(element);
      const width = parentRect.width || 1;
      entries.push({
        path: selector,
        cls: Array.from(element.classList).filter((cls) => /grid|col|flex|w-|gap|p-\d|m-\d|justify|items/.test(cls)).join(' '),
        fx: round((rect.left - parentRect.left) / width, 4),
        fw: round(rect.width / width, 4),
        py: round(rect.top - parentRect.top, 1),
        h: round(rect.height, 1),
        pl: round(parseFloat(style.paddingLeft) || 0, 1),
        pr: round(parseFloat(style.paddingRight) || 0, 1),
      });
    }
    return { entries, missing };
  }, paths);
}

const STABLE_TIMEOUT_MS = 4000;
const STABLE_INTERVAL_MS = 200;

/**
 * Mede ate duas leituras consecutivas coincidirem (animacoes do Angular/CDK e carregamentos assincronos nao sao
 * travados por CSS injetado). Devolve a ultima leitura e o que ainda oscilava ao esgotar o tempo.
 */
async function measureStable(page: Page, paths: string[]): Promise<{ entries: GeometryEntry[]; missing: string[]; unstable: string[] }> {
  let previous = await measurePaths(page, paths);
  let unstable: string[] = [];
  const deadline = Date.now() + STABLE_TIMEOUT_MS;
  while (Date.now() < deadline) {
    await page.waitForTimeout(STABLE_INTERVAL_MS);
    const current = await measurePaths(page, paths);
    unstable = diffEntries(previous.entries, current.entries);
    if (unstable.length === 0 && current.entries.length === previous.entries.length) return { ...current, unstable };
    previous = current;
  }
  return { ...previous, unstable };
}

function baselineFile(testInfo: TestInfo, screen: string, viewport: number): string {
  return path.join(testInfo.project.testDir, 'layout', '__geometry__', `${screen}-${viewport}-${process.platform}.json`);
}

/**
 * Captura (GEOMETRY_UPDATE=1) ou verifica a geometria de uma tela no viewport atual.
 * Chamar depois de a tela estar no estado desejado (dialog aberto, etc.).
 */
export async function expectGeometry(page: Page, testInfo: TestInfo, screen: string, viewport: number): Promise<void> {
  const file = baselineFile(testInfo, screen, viewport);
  const update = process.env.GEOMETRY_UPDATE === '1';

  if (update || !fs.existsSync(file)) {
    if (!update) {
      throw new Error(`Baseline de geometria ausente: ${path.relative(process.cwd(), file)}. Gere com GEOMETRY_UPDATE=1 (ver e2e/README.md).`);
    }
    const paths = await discoverPaths(page);
    const stable = await measureStable(page, paths);
    expect(stable.unstable, `geometria instavel apos ${STABLE_TIMEOUT_MS}ms em ${screen}@${viewport}`).toEqual([]);
    const captured: GeometryBaseline = { viewport, platform: process.platform, entries: stable.entries };
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(captured, null, 1) + '\n');
    return;
  }

  const baseline = JSON.parse(fs.readFileSync(file, 'utf8')) as GeometryBaseline;
  const current = await measureStable(page, baseline.entries.map((entry) => entry.path));
  expect(current.missing, `elementos do baseline que sumiram em ${screen}@${viewport}`).toEqual([]);
  const diffs = diffEntries(baseline.entries, current.entries);
  expect(diffs, `geometria divergente em ${screen}@${viewport} (${diffs.length} elemento(s))`).toEqual([]);
}

function diffEntries(expected: GeometryEntry[], actual: GeometryEntry[]): string[] {
  const byPath = new Map(actual.map((entry) => [entry.path, entry]));
  const diffs: string[] = [];
  for (const before of expected) {
    const after = byPath.get(before.path);
    if (!after) { diffs.push(`${before.path}: oculto/ausente`); continue; }
    const problems: string[] = [];
    if (Math.abs(after.fx - before.fx) > FRACTION_TOLERANCE) problems.push(`x ${before.fx}->${after.fx}`);
    if (Math.abs(after.fw - before.fw) > FRACTION_TOLERANCE) problems.push(`largura ${before.fw}->${after.fw}`);
    if (Math.abs(after.py - before.py) > PIXEL_TOLERANCE) problems.push(`topo ${before.py}->${after.py}px`);
    if (Math.abs(after.h - before.h) > PIXEL_TOLERANCE) problems.push(`altura ${before.h}->${after.h}px`);
    if (Math.abs(after.pl - before.pl) > PIXEL_TOLERANCE || Math.abs(after.pr - before.pr) > PIXEL_TOLERANCE) problems.push(`padding ${before.pl}/${before.pr}->${after.pl}/${after.pr}`);
    if (problems.length) diffs.push(`${before.path} [${before.cls}]: ${problems.join(', ')}`);
  }
  return diffs;
}
