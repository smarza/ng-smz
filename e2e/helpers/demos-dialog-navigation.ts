import { expect, type Page } from '@playwright/test';

/** Route path for the dialog demo (under demos layout). */
export const DEMO_DIALOG_ROUTE_PATH = '/dialogs';

/**
 * Stable `data-testid` for a dialog use-case section (see `dialog-demo.component.html`).
 */
export function getDemoDialogUseCaseTestId(useCaseId: string): string {
  return `demo-dialog-${useCaseId}`;
}

/**
 * Stable `data-testid` for the button that opens a dialog use case.
 */
export function getDemoDialogOpenButtonTestId(useCaseId: string): string {
  return `demo-dialog-${useCaseId}-open`;
}

/**
 * Hierarchical dialog `data-testid` derived from the builder root (`withDialogTestId`).
 */
export function getDialogTestId(root: string, suffix?: string): string {
  if (suffix == null || suffix === '') {
    return root;
  }

  return `${root}-${suffix}`;
}

/**
 * Custom footer button `data-testid` (`{root}-custom-{key}`).
 */
export function getDialogCustomButtonTestId(root: string, key: string): string {
  return getDialogTestId(root, `custom-${key}`);
}

/**
 * Opens the dialog demo and scrolls to the given use case via URL fragment.
 */
export async function navigateToDialogUseCase(page: Page, useCaseId: string): Promise<void> {
  await page.goto(`${DEMO_DIALOG_ROUTE_PATH}#${useCaseId}`);

  const section = page.getByTestId(getDemoDialogUseCaseTestId(useCaseId));

  await section.scrollIntoViewIfNeeded();
  await expect(section).toBeVisible();
}

/**
 * Opens the dialog for a demo use case and waits for the library shell test id.
 */
export async function openDialogUseCase(page: Page, useCaseId: string): Promise<void> {
  await navigateToDialogUseCase(page, useCaseId);

  const section = page.getByTestId(getDemoDialogUseCaseTestId(useCaseId));

  await section.getByTestId(getDemoDialogOpenButtonTestId(useCaseId)).click();
  await expect(page.getByTestId(getDialogTestId(useCaseId))).toBeVisible();
}
