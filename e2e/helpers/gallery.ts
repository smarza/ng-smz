import { Page } from '@playwright/test';
import { SMZ_GALLERY_MANIFEST } from '../../projects/ngx-smz-ui/src/lib/modules/smz-design-system/gallery/manifest/gallery-manifest';
import { SMZ_GALLERY_DEFAULT_SCENE, SmzGalleryManifestEntry } from '../../projects/ngx-smz-ui/src/lib/modules/smz-design-system/gallery/manifest/gallery-manifest.models';
import { LAYOUT_GALLERY_MANIFEST } from '../../projects/ngx-smz-ui-layout/src/lib/gallery/layout.manifest';

/** Entradas do core e do kit, mais as da casca do layout que o demos registra por `SMZ_GALLERY_ENTRIES`. */
export const GALLERY_MANIFEST: SmzGalleryManifestEntry[] = [...SMZ_GALLERY_MANIFEST, ...LAYOUT_GALLERY_MANIFEST];

export const GALLERY_ROUTE_PATH = '/design-system/gallery';

/** Largura única das capturas da galeria: o que se compara aqui é estilo por estado, não responsividade. */
export const GALLERY_VIEWPORT = 1200;

/**
 * Opções das capturas da galeria.
 * Tolerância: 0,02 por pixel (o padrão do Playwright, 0,2, deixa passar troca real de cor) e até 16 pixels por captura.
 * Com zero pixels, cenas com várias camadas sobrepostas (pilha de toasts) falham de vez em quando por 5 pixels de
 * antialiasing na borda; qualquer mudança real de cor, borda ou texto passa muito de 16 pixels.
 */
export const GALLERY_SHOT = { animations: 'disabled' as const, caret: 'hide' as const, maxDiffPixels: 16, threshold: 0.02, fullPage: true };

/** A moldura do demos (cabeçalho, menu, índice) não faz parte da galeria; o espaço dela continua no layout. */
export const GALLERY_HIDE_CHROME_CSS = '.demos-header, .demos-sidebar, smz-faqs { visibility: hidden !important; }';

/** Relógio fixo: o calendário marca "hoje" e a captura não pode depender do dia em que roda. */
export const GALLERY_FIXED_NOW = new Date('2026-03-10T12:00:00');

export interface GalleryScene {
  entry: SmzGalleryManifestEntry;
  scene: string;
  /** Nome estável da captura, sem modo nem plataforma: `<id>` ou `<id>-<cena>`. */
  name: string;
  url: string;
}

/** Uma cena por captura: a padrão de cada entrada e as declaradas no manifesto. */
export function listGalleryScenes(manifest: SmzGalleryManifestEntry[] = GALLERY_MANIFEST): GalleryScene[] {
  return manifest.flatMap((entry) =>
    [SMZ_GALLERY_DEFAULT_SCENE, ...(entry.scenes ?? [])].map((scene) => ({
      entry,
      scene,
      name: scene === SMZ_GALLERY_DEFAULT_SCENE ? entry.id : `${entry.id}-${scene}`,
      url: scene === SMZ_GALLERY_DEFAULT_SCENE ? `${GALLERY_ROUTE_PATH}/${entry.id}` : `${GALLERY_ROUTE_PATH}/${entry.id}?scene=${scene}`,
    })),
  );
}

/** Abre uma cena da galeria e espera a entrada renderizar e abrir os overlays da cena. */
export async function openGalleryScene(page: Page, scene: GalleryScene): Promise<void> {
  await page.goto(scene.url);
  const host = page.locator('[data-smz-gallery-entry][data-smz-gallery-ready]');
  await host.waitFor({ state: 'attached' });
  // Entrada do manifesto que o app não conhece (bundle defasado ou erro de compilação): falha em vez de capturar o aviso.
  if ((await host.getAttribute('data-smz-gallery-missing')) != null) throw new Error(`Galeria: a entrada "${scene.entry.id}" não existe no app em execução.`);
}

const FOCUSABLE = 'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"]), [role="combobox"], [role="switch"], [role="checkbox"], [role="radio"]';
const TARGET_ATTRIBUTE = 'data-smz-forced';

/**
 * Aplica os pseudo-estados declarados pelos casos da galeria (`<smz-gallery-case force="hover" target="...">`).
 *
 * Usa o protocolo do Chromium (`CSS.forcePseudoState`) para forçar `:hover`, `:focus`, `:focus-visible` e `:active`
 * em vários elementos ao mesmo tempo, o que o mouse e o foco reais não permitem. Para hover, o estado também é
 * forçado nos ancestrais dentro do caso (como no hover real) e os eventos `mouseenter`/`mouseover` são disparados,
 * porque parte dos componentes marca o item ativo por evento e não por `:hover`.
 */
export async function forceGalleryPseudoStates(page: Page): Promise<number> {
  const marked = await page.evaluate(
    ([focusable, attribute]) => {
      let count = 0;
      for (const item of Array.from(document.querySelectorAll<HTMLElement>('[data-smz-force]'))) {
        const states = (item.getAttribute('data-smz-force') ?? '').split(/\s+/).filter(Boolean);
        const selector = item.getAttribute('data-smz-force-target');
        const target = item.querySelector<HTMLElement>(selector != null && selector !== '' ? selector : focusable);
        if (target == null || states.length === 0) continue;
        target.setAttribute(attribute, states.join(' '));
        count += 1;
        if (states.includes('hover')) {
          for (let parent = target.parentElement; parent != null && parent !== item; parent = parent.parentElement) {
            if (!parent.hasAttribute(attribute)) parent.setAttribute(attribute, 'hover');
          }
          target.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }));
          target.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
        }
      }

      return count;
    },
    [FOCUSABLE, TARGET_ATTRIBUTE] as const,
  );
  if (marked === 0) return 0;

  const client = await page.context().newCDPSession(page);
  await client.send('DOM.enable');
  await client.send('CSS.enable');
  const { root } = await client.send('DOM.getDocument', { depth: 0 });
  const { nodeIds } = await client.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: `[${TARGET_ATTRIBUTE}]` });
  for (const nodeId of nodeIds) {
    const { attributes } = await client.send('DOM.getAttributes', { nodeId });
    const states = (attributes[attributes.indexOf(TARGET_ATTRIBUTE) + 1] ?? '').split(' ').filter(Boolean);
    await client.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: states });
  }

  return marked;
}
