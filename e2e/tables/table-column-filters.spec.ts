import { expect, test, type Locator, type Page } from '@playwright/test';
import { navigateToTableUseCase } from '../helpers/demos-table-navigation';

const ROOT = 'columns-with-filter';
const ROW_PREFIX = `${ROOT}-row-`;

/** Cabecalhos das colunas que tem filtro por coluna neste demo. */
const FILTER_COLUMNS = ['Product', 'Category', 'Price', 'Stock', 'Date', 'Active'];

function section(page: Page): Locator {
  return page.getByTestId(`demo-table-${ROOT}`);
}

function overlay(page: Page): Locator {
  return page.locator('.p-column-filter-overlay');
}

async function openFilter(page: Page, header: string): Promise<void> {
  await section(page).locator('th', { hasText: header }).first().locator('.p-column-filter-menu-button').click();
  await expect(overlay(page)).toBeVisible();
  // Espera a animacao de entrada terminar (o painel so e interativo depois dela).
  await expect(overlay(page)).toHaveCSS('opacity', '1');
}

/**
 * Todos os filtros de coluna aplicam na hora (sem botao "Aplicar"). Aqui so se confirma isso
 * e se fecha o painel clicando fora dele.
 */
async function applyFilter(page: Page): Promise<void> {
  await expect(overlay(page).getByRole('button', { name: 'Aplicar' })).toHaveCount(0);
  await page.locator('body').click({ position: { x: 5, y: 5 } });
  await expect(overlay(page)).toHaveCount(0);
}

/** As linhas visiveis convergem para o esperado (filtros com debounce). */
async function expectRows(page: Page, expected: string[]): Promise<void> {
  await expect.poll(async () => (await visibleRows(page)).sort()).toEqual([...expected].sort());
}

/** Ids das linhas visiveis (sufixo do data-testid). */
async function visibleRows(page: Page): Promise<string[]> {
  const ids = await section(page)
    .locator(`[data-testid^="${ROW_PREFIX}"]`)
    .evaluateAll((rows) => rows.map((row) => row.getAttribute('data-testid') ?? ''));
  return ids.filter((id) => /^columns-with-filter-row-[a-z0-9-]+$/.test(id)).map((id) => id.replace(ROW_PREFIX, ''));
}

/** Escolhe uma opcao de um `ui-select` do painel do filtro (painel do CDK, clique real). */
async function chooseSelectOption(page: Page, select: Locator, optionName: RegExp | string): Promise<void> {
  await select.locator('[role=combobox]').click();
  await page.locator('.cdk-overlay-container').getByRole('option', { name: optionName }).first().click();
  // O painel do filtro nao pode fechar ao clicar numa opcao.
  await expect(overlay(page)).toBeVisible();
}

async function clearAll(page: Page): Promise<void> {
  await section(page).getByRole('button', { name: 'Limpar Filtros' }).click();
}

test.describe('Table column filters', () => {
  let errors: string[];

  test.beforeEach(async ({ page }) => {
    errors = [];
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
    page.on('console', (message) => {
      // Erros e avisos do Angular (ex.: NG0956 - colecao recriada por track por identidade).
      if (message.type() === 'error' || (message.type() === 'warning' && /NG0\d+/.test(message.text()))) errors.push(`console: ${message.text()}`);
    });
    await navigateToTableUseCase(page, ROOT);
    await expect(section(page).locator(`[data-testid^="${ROW_PREFIX}"]`).first()).toBeVisible();
  });

  test.afterEach(() => {
    expect(errors).toEqual([]);
  });

  for (const header of FILTER_COLUMNS) {
    test(`${header}: dropdown do filtro renderiza rotulos legiveis`, async ({ page }) => {
      await openFilter(page, header);

      const panel = overlay(page);
      await expect(panel).not.toContainText('[object Object]');

      const selects = panel.locator('ui-select');
      const count = await selects.count();
      for (let index = 0; index < count; index += 1) {
        await expect(selects.nth(index)).not.toHaveText(/^\s*$/);
        await expect(selects.nth(index)).not.toContainText('[object Object]');
      }

      // As listas dos selects tambem precisam ter texto legivel.
      if (count > 0) {
        await selects.first().locator('[role=combobox]').click();
        const options = page.locator('.cdk-overlay-container').getByRole('option');
        await expect(options.first()).toBeVisible();
        const texts = await options.allTextContents();
        expect(texts.length).toBeGreaterThan(0);
        for (const text of texts) {
          expect(text.trim()).not.toBe('');
          expect(text).not.toContain('[object Object]');
        }
        await page.keyboard.press('Escape');
      }
    });
  }

  test('Product (texto): "comeca com" e "contem"', async ({ page }) => {
    await openFilter(page, 'Product');
    await overlay(page).locator('input').first().fill('desk');
    await applyFilter(page);
    await expectRows(page, ['desk-lamp']);

    await openFilter(page, 'Product');
    const matchMode = overlay(page).locator('ui-select').nth(1);
    await chooseSelectOption(page, matchMode, /cont[eé]m/i);
    await applyFilter(page);
    await expectRows(page, ['desk-lamp', 'standing-desk']);
  });

  test('Product (texto): aplica sem botao, mesmo digitando e fechando o painel logo em seguida', async ({ page }) => {
    await openFilter(page, 'Product');
    await expect(overlay(page).getByRole('button', { name: 'Aplicar' })).toHaveCount(0);
    await overlay(page).locator('input').first().fill('desk');
    await page.locator('body').click({ position: { x: 5, y: 5 } }); // fecha antes do debounce
    await expectRows(page, ['desk-lamp']);
  });

  test('Product (texto): varias regras (contem "desk" E nao contem "lamp")', async ({ page }) => {
    const initial = await visibleRows(page);
    await openFilter(page, 'Product');
    const constraints = overlay(page).locator('.p-column-filter-constraint');

    await chooseSelectOption(page, constraints.first().locator('ui-select'), /cont[eé]m/i);
    await constraints.first().locator('input').fill('desk');
    await expectRows(page, ['desk-lamp', 'standing-desk']);

    await overlay(page).getByRole('button', { name: /adicionar regra/i }).click();
    await expect(constraints).toHaveCount(2);
    await chooseSelectOption(page, constraints.nth(1).locator('ui-select'), /n[aã]o cont[eé]m/i);
    await constraints.nth(1).locator('input').fill('lamp');
    await expectRows(page, ['standing-desk']);

    // Trocar o operador para "Qualquer" (OU) reaplica na hora: "contem desk" OU "nao contem lamp" casa com todas as linhas.
    await chooseSelectOption(page, overlay(page).locator('.p-column-filter-operator ui-select'), /qualquer/i);
    await expectRows(page, initial);
  });

  test('Category (multi-select): um e varios valores', async ({ page }) => {
    await openFilter(page, 'Category');
    await overlay(page).locator('[role=combobox]').click();
    await page.locator('.cdk-overlay-container').getByRole('option', { name: 'Audio' }).click();
    await expect(overlay(page)).toBeVisible(); // clicar na lista nao fecha o painel do filtro
    await page.locator('.cdk-overlay-container').getByRole('option', { name: 'Storage' }).click();
    await page.keyboard.press('Escape'); // fecha a lista; o filtro continua aberto
    await expect(overlay(page)).toBeVisible();
    await applyFilter(page);

    await expectRows(page, ['bluetooth-speaker', 'external-hdd-2tb', 'headset-gamer', 'ssd-1tb']);
  });

  test('Stock (numerico): "maior que"', async ({ page }) => {
    await openFilter(page, 'Stock');
    await chooseSelectOption(page, overlay(page).locator('ui-select').nth(1), /maior que/i);
    await overlay(page).locator('ui-input-number input').fill('50');
    await applyFilter(page);

    await expectRows(page, ['desk-lamp', 'usb-c-hub', 'wireless-mouse']);
  });

  test('Price (moeda): "menor que"', async ({ page }) => {
    await openFilter(page, 'Price');
    await chooseSelectOption(page, overlay(page).locator('ui-select').nth(1), /menor que/i);
    await overlay(page).locator('ui-input-number input').fill('200');
    await applyFilter(page);

    await expectRows(page, ['bluetooth-speaker', 'desk-lamp', 'usb-c-hub', 'wireless-mouse']);
  });

  test('Date: "data e"', async ({ page }) => {
    await openFilter(page, 'Date');
    await chooseSelectOption(page, overlay(page).locator('ui-select').nth(1), /^igual a$/i);
    await overlay(page).locator('ui-date-picker input').fill('15/01/2024');
    await overlay(page).locator('ui-date-picker input').press('Enter');
    await applyFilter(page);

    await expectRows(page, ['notebook-pro']);
  });

  test('Active (booleano)', async ({ page }) => {
    await openFilter(page, 'Active');
    await overlay(page).locator('ui-checkbox').click();
    await applyFilter(page);

    const rows = await visibleRows(page);
    expect(rows).not.toContain('monitor-27');
    expect(rows).not.toContain('headset-gamer');
    expect(rows.length).toBeGreaterThan(0);
  });

  test('filtros acumulados (Category + Product + Stock) e limpar', async ({ page }) => {
    const initial = await visibleRows(page);

    await openFilter(page, 'Category');
    await overlay(page).locator('[role=combobox]').click();
    await page.locator('.cdk-overlay-container').getByRole('option', { name: 'Office' }).click();
    await page.keyboard.press('Escape');
    await applyFilter(page);
    await expectRows(page, ['desk-lamp', 'standing-desk']);

    await openFilter(page, 'Product');
    await chooseSelectOption(page, overlay(page).locator('ui-select').nth(1), /cont[eé]m/i);
    await overlay(page).locator('input').first().fill('desk');
    await applyFilter(page);
    await expectRows(page, ['desk-lamp', 'standing-desk']);

    await openFilter(page, 'Stock');
    await chooseSelectOption(page, overlay(page).locator('ui-select').nth(1), /maior que/i);
    await overlay(page).locator('ui-input-number input').fill('50');
    await applyFilter(page);
    await expectRows(page, ['desk-lamp']);

    await clearAll(page);
    await expectRows(page, initial);
  });

  test('filtro de coluna combinado com a pesquisa global', async ({ page }) => {
    await openFilter(page, 'Category');
    await overlay(page).locator('[role=combobox]').click();
    await page.locator('.cdk-overlay-container').getByRole('option', { name: 'Accessories' }).click();
    await page.keyboard.press('Escape');
    await applyFilter(page);
    await expectRows(page, ['mechanical-keyboard', 'usb-c-hub', 'wireless-mouse']);

    await section(page).getByTestId(`${ROOT}-search`).fill('mouse');
    await expect.poll(async () => visibleRows(page)).toEqual(['wireless-mouse']);
  });
});

const OBJECT_ROOT = 'object-filters';

test.describe('Table column filters (objetos)', () => {
  let errors: string[];

  test.beforeEach(async ({ page }) => {
    errors = [];
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
    page.on('console', (message) => {
      // Erros e avisos do Angular (ex.: NG0956 - colecao recriada por track por identidade).
      if (message.type() === 'error' || (message.type() === 'warning' && /NG0\d+/.test(message.text()))) errors.push(`console: ${message.text()}`);
    });
    await navigateToTableUseCase(page, OBJECT_ROOT);
    await expect(page.getByTestId(`demo-table-${OBJECT_ROOT}`).locator(`[data-testid^="${OBJECT_ROOT}-row-"]`).first()).toBeVisible();
  });

  test.afterEach(() => {
    expect(errors).toEqual([]);
  });

  const objSection = (page: Page): Locator => page.getByTestId(`demo-table-${OBJECT_ROOT}`);
  const objRows = async (page: Page): Promise<string[]> =>
    (await objSection(page).locator(`[data-testid^="${OBJECT_ROOT}-row-"]`).evaluateAll((rows) => rows.map((row) => row.getAttribute('data-testid') ?? '')))
      .filter((id) => /^object-filters-row-[a-z0-9-]+$/.test(id))
      .map((id) => id.replace(`${OBJECT_ROOT}-row-`, ''))
      .sort();
  const expectObjRows = async (page: Page, expected: string[]): Promise<void> => {
    await expect.poll(async () => objRows(page)).toEqual([...expected].sort());
  };
  const openObj = async (page: Page, header: string): Promise<void> => {
    await objSection(page).locator('th', { hasText: header }).first().locator('.p-column-filter-menu-button').click();
    await expect(overlay(page)).toBeVisible();
    await expect(overlay(page)).toHaveCSS('opacity', '1');
  };
  const pickOptions = async (page: Page, names: string[]): Promise<void> => {
    await overlay(page).locator('[role=combobox]').click();
    for (const name of names) {
      await page.locator('.cdk-overlay-container').getByRole('option', { name }).click();
      await expect(overlay(page)).toBeVisible();
    }
    await page.keyboard.press('Escape');
  };

  test('dropdown (objeto): rotulos legiveis e filtra', async ({ page }) => {
    await openObj(page, 'Department');
    await expect(overlay(page)).not.toContainText('[object Object]');
    await overlay(page).locator('[role=combobox]').click();
    const texts = await page.locator('.cdk-overlay-container').getByRole('option').allTextContents();
    expect(texts.map((t) => t.trim()).sort()).toEqual(['Engineering', 'Finance', 'Operations']);
    await page.locator('.cdk-overlay-container').getByRole('option', { name: 'Operations' }).click();
    await applyFilter(page);
    await expectObjRows(page, ['carla', 'elisa']);
  });

  test('multi-select (objeto): varios valores', async ({ page }) => {
    await openObj(page, 'Team');
    await pickOptions(page, ['Beta']);
    await applyFilter(page);
    await expectObjRows(page, ['bruno', 'diego', 'elisa']);
  });

  test('multi-select de array: algum papel', async ({ page }) => {
    await openObj(page, 'Roles');
    await pickOptions(page, ['Auditor']);
    await applyFilter(page);
    await expectObjRows(page, ['carla', 'diego', 'elisa']);
  });

  test('objetos acumulados: Team Beta + Roles Auditor + Department Finance', async ({ page }) => {
    await openObj(page, 'Team');
    await pickOptions(page, ['Beta']);
    await applyFilter(page);
    await openObj(page, 'Roles');
    await pickOptions(page, ['Auditor']);
    await applyFilter(page);
    await expectObjRows(page, ['diego', 'elisa']);

    await openObj(page, 'Department');
    await overlay(page).locator('[role=combobox]').click();
    await page.locator('.cdk-overlay-container').getByRole('option', { name: 'Finance' }).click();
    await applyFilter(page);
    await expectObjRows(page, ['diego']);

    await objSection(page).getByRole('button', { name: 'Limpar Filtros' }).click();
    await expect.poll(async () => (await objRows(page)).length).toBe(5);
  });
});
