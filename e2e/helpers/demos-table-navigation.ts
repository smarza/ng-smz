import { expect, type Page } from '@playwright/test';

/** Route path for the table demo (under demos layout). */
export const DEMO_TABLE_ROUTE_PATH = '/table';

/** localStorage key for viewport persistence demo (anonymous user + 'basic-table'). */
export const VIEWPORT_PERSISTENCE_STORAGE_KEY = 'anonymous_basic-table';

/**
 * Stable `data-testid` for a table use-case section (see `table-demo.component.html`).
 */
export function getDemoTableUseCaseTestId(useCaseId: string): string {
  return `demo-table-${useCaseId}`;
}

/**
 * Opens the table demo page (no fragment).
 */
export async function openTableDemo(page: Page): Promise<void> {
  await page.goto(DEMO_TABLE_ROUTE_PATH);
}

/**
 * Opens the table demo and scrolls to the given use case via URL fragment.
 */
export async function navigateToTableUseCase(page: Page, useCaseId: string): Promise<void> {
  await page.goto(`${DEMO_TABLE_ROUTE_PATH}#${useCaseId}`);

  const section = page.getByTestId(getDemoTableUseCaseTestId(useCaseId));

  await section.scrollIntoViewIfNeeded();
  await expect(section).toBeVisible();
}

/**
 * Clears persisted viewport state for the viewport-persistence demo.
 */
export async function clearViewportPersistenceStorage(page: Page): Promise<void> {
  await page.evaluate((storageKey) => {
    localStorage.removeItem(storageKey);
  }, VIEWPORT_PERSISTENCE_STORAGE_KEY);
}
