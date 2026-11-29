import { expect, Locator, Page, test } from '@playwright/test';

/** ng-smz#87: o painel suspenso ocupa pelo menos a largura do campo (antes encolhia para o texto das opções). */
test.describe('ui-select / ui-multi-select: largura do painel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ui-kit-extras');
    await expect(page.getByTestId('sel-plain')).toBeVisible();
  });

  async function widths(page: Page, host: Locator): Promise<{ trigger: number; panel: number }> {
    const trigger = host.locator('[role=combobox]');
    await trigger.click();
    const panel = page.locator('.cdk-overlay-pane > div').filter({ has: page.getByRole('listbox') });
    await expect(panel).toBeVisible();
    const triggerBox = await trigger.boundingBox();
    const panelBox = await panel.boundingBox();
    return { trigger: triggerBox!.width, panel: panelBox!.width };
  }

  test('ui-select: painel com a largura do campo', async ({ page }) => {
    const { trigger, panel } = await widths(page, page.getByTestId('sel-plain'));
    expect(panel).toBeGreaterThanOrEqual(trigger - 0.5);
  });

  test('ui-multi-select: painel com a largura do campo', async ({ page }) => {
    const { trigger, panel } = await widths(page, page.getByTestId('msel-address'));
    expect(panel).toBeGreaterThanOrEqual(trigger - 0.5);
  });
});
