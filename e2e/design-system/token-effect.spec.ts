import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Page, expect, test } from '@playwright/test';
import { GALLERY_VIEWPORT, GalleryScene, forceGalleryPseudoStates, listGalleryScenes, openGalleryScene } from '../helpers/gallery';
import { prepareDeterministicPage } from '../helpers/geometry';

/**
 * Efeito por token (ng-smz#89): todo token do catálogo que vira variável CSS precisa mudar a renderização de
 * alguma cena da galeria. Um token declarado e ignorado pelos componentes falha aqui.
 *
 * Para cada token, a variável é trocada por um valor sentinela no `<html>` e a assinatura de estilo computado
 * da cena é comparada com a original.
 */

interface CatalogToken {
  path: string;
  layer: 'primitive' | 'semantic' | 'component';
  type: string;
  cssVar?: string;
  legacyChannels?: string;
  components?: string[];
}

const CATALOG = JSON.parse(readFileSync(join(__dirname, '../../projects/ngx-smz-ui-kit/tokens/tokens.json'), 'utf8')) as { tokens: CatalogToken[]; galleryEntries?: Record<string, string[]> };
const TOKENS = CATALOG.tokens.filter((item) => item.layer === 'semantic' && item.cssVar != null);
const COMPONENT_TOKENS = CATALOG.tokens.filter((item) => item.layer === 'component');

/** Cenas que, juntas, exercitam os tokens. Acrescente a cena do componente ao criar tokens novos. */
const SCENES = ['button', 'input', 'select-open', 'card', 'dialog-open', 'tooltip-dark-rich', 'paginator', 'tabs'];

/**
 * Sem transição de propriedade, o estilo computado reflete a variável trocada na hora. A página é preparada mantendo as
 * transições (`keepTransitions`), e só a propriedade animada é zerada aqui. A especificidade com id vence
 * os utilitários `!important` do Tailwind do demos; a duração fica intacta porque também é um token medido aqui.
 */
const NO_TRANSITION_CSS = 'html *:not(#smz-no-transition) { transition-property: none !important; }';

const SENTINEL: Record<string, string> = {
  color: 'rgb(1 2 3)',
  dimension: '7.5px',
  fontFamily: 'Courier New',
  fontWeight: '900',
  number: '3',
  shadow: '0 0 0 9px rgb(1 2 3)',
  duration: '777ms',
  string: 'smz-sentinel',
};

/** Variáveis e valores a aplicar para um token: a cor também troca o alias em canais, de onde o preset a deriva. */
function overridesFor(item: CatalogToken): Record<string, string> {
  const out: Record<string, string> = { [item.cssVar as string]: SENTINEL[item.type] ?? SENTINEL['string'] };
  if (item.legacyChannels != null) out[item.legacyChannels] = '1 2 3';

  return out;
}

/** Tokens cuja troca altera o estilo computado de algum elemento da página. */
async function effectiveTokens(page: Page, pending: CatalogToken[]): Promise<string[]> {
  const jobs = pending.map((item) => ({ path: item.path, overrides: overridesFor(item) }));

  return page.evaluate((items) => {
    const PROPERTIES = [
      'color', 'background-color', 'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color',
      'outline-color', 'box-shadow', 'border-top-left-radius', 'border-bottom-right-radius', 'font-family', 'font-size',
      'font-weight', 'line-height', 'height', 'min-height', 'width', 'padding-left', 'padding-right', 'padding-top',
      'gap', 'transition-duration', 'fill', 'stroke', 'opacity', 'min-width', 'max-width', 'max-height', 'margin-top', 'margin-left',
      'border-top-width', 'border-left-width', 'outline-width', 'z-index', 'top', 'left',
    ];
    // Pseudo-elementos com conteúdo também desenham tokens (faixa de tipo, borda de célula): entram com um conjunto menor.
    const PSEUDO_PROPERTIES = [
      'color', 'background-color', 'border-top-color', 'border-left-color', 'border-top-width', 'border-right-width',
      'border-bottom-width', 'border-left-width', 'width', 'height', 'opacity',
    ];
    const elements = Array.from(document.querySelectorAll<HTMLElement>('body *'));
    const signature = (): string => {
      const parts: string[] = [];
      for (const element of elements) {
        const style = getComputedStyle(element);
        parts.push(PROPERTIES.map((property) => style.getPropertyValue(property)).join('|'));
        if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
          parts.push(getComputedStyle(element, '::placeholder').getPropertyValue('color'));
        }
        for (const pseudo of ['::before', '::after']) {
          const pseudoStyle = getComputedStyle(element, pseudo);
          const content = pseudoStyle.getPropertyValue('content');
          if (content !== 'none' && content !== 'normal') parts.push(PSEUDO_PROPERTIES.map((property) => pseudoStyle.getPropertyValue(property)).join('|'));
        }
      }

      return parts.join('\n');
    };
    const root = document.documentElement;
    const original = signature();
    const changed: string[] = [];
    for (const item of items) {
      for (const [name, value] of Object.entries(item.overrides)) root.style.setProperty(name, value);
      if (signature() !== original) changed.push(item.path);
      for (const name of Object.keys(item.overrides)) root.style.removeProperty(name);
    }

    return changed;
  }, jobs);
}

test('todo token do catálogo altera a renderização de alguma cena da galeria', async ({ page }) => {
  test.setTimeout(180_000);
  const scenes = listGalleryScenes();
  let pending = [...TOKENS];
  for (const name of SCENES) {
    const scene = scenes.find((candidate) => candidate.name === name) as GalleryScene;
    expect(scene, `cena "${name}" não existe na galeria`).toBeDefined();
    await openGalleryScene(page, scene);
    await prepareDeterministicPage(page, GALLERY_VIEWPORT, { keepTransitions: true });
    await page.addStyleTag({ content: NO_TRANSITION_CSS });
    await forceGalleryPseudoStates(page);
    const effective = new Set(await effectiveTokens(page, pending));
    pending = pending.filter((item) => !effective.has(item.path));
    if (pending.length === 0) break;
  }
  expect(pending.map((item) => `${item.path} (${item.cssVar})`), 'tokens sem efeito em nenhuma cena').toEqual([]);
});

/**
 * Tokens de componente: cada um precisa mudar a renderização de alguma cena da entrada do próprio componente
 * (o primeiro segmento do caminho é o id da entrada na galeria: `selectButton.*` -> `select-button`; os grupos do
 * core e do layout declaram as suas entradas em `components/gallery-entries.ts`).
 */
const BY_COMPONENT = new Map<string, CatalogToken[]>();
for (const item of COMPONENT_TOKENS) {
  const component = item.components?.[0] ?? item.path.split('.')[0];
  BY_COMPONENT.set(component, [...(BY_COMPONENT.get(component) ?? []), item]);
}

for (const [component, tokens] of BY_COMPONENT) {
  test(`todo token de ${component} altera a renderização da entrada na galeria`, async ({ page }) => {
    test.setTimeout(180_000);
    const entries = CATALOG.galleryEntries?.[component] ?? [component];
    // Lista vazia em `gallery-entries.ts`: o grupo ainda não tem como aparecer na galeria. Fica visível como pendência.
    test.fixme(entries.length === 0, `"${component}" não tem entrada na galeria (ver components/gallery-entries.ts)`);
    const scenes = listGalleryScenes().filter((candidate) => entries.includes(candidate.entry.id));
    expect(scenes.length, `o componente "${component}" não tem entrada na galeria`).toBeGreaterThan(0);
    let pending = [...tokens];
    for (const scene of scenes) {
      await openGalleryScene(page, scene);
      await prepareDeterministicPage(page, GALLERY_VIEWPORT, { keepTransitions: true });
      await page.addStyleTag({ content: NO_TRANSITION_CSS });
      await forceGalleryPseudoStates(page);
      const effective = new Set(await effectiveTokens(page, pending));
      pending = pending.filter((item) => !effective.has(item.path));
      if (pending.length === 0) break;
    }
    expect(pending.map((item) => `${item.path} (${item.cssVar})`), 'tokens sem efeito em nenhuma cena').toEqual([]);
  });
}
