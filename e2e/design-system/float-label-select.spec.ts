import { expect, test } from '@playwright/test';
import { GalleryScene, listGalleryScenes, openGalleryScene } from '../helpers/gallery';

/**
 * O rótulo flutuante reconhece "o select mostra o placeholder" pelo atributo `data-placeholder` que `ui-select`,
 * `ui-multi-select` e `ui-tree-select` põem no texto, e não por nome de classe (ng-smz#97).
 */
test('float-label fica em repouso enquanto o select mostra o placeholder e flutua com valor', async ({ page }) => {
  const scene = listGalleryScenes().find((candidate) => candidate.name === 'float-label-selects') as GalleryScene;
  expect(scene, 'cena "float-label-selects" não existe na galeria').toBeDefined();
  await openGalleryScene(page, scene);

  const labels = page.locator('ui-float-label');
  // Por variante (3): três selects sem valor, três com placeholder e três com valor.
  await expect(labels).toHaveCount(27);
  await expect(page.locator('ui-float-label [role=combobox] [data-placeholder]')).toHaveCount(18);

  const states = await labels.evaluateAll((elements) => elements.map((element) => ({
    placeholder: element.querySelector('[data-placeholder]') !== null,
    state: element.getAttribute('data-state'),
  })));
  for (const item of states) expect(item.state).toBe(item.placeholder ? 'resting' : 'floated');
  expect(states.filter((item) => item.state === 'floated')).toHaveLength(9);
});
