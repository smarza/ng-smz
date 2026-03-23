import { expect, type Page } from '@playwright/test';

/** Route path for the forms demo (under demos layout). */
export const DEMO_FORMS_ROUTE_PATH = '/forms';

/**
 * Stable `data-testid` for a forms use-case section (see `forms-demo.component.html`).
 */
export function getDemoFormsUseCaseTestId(useCaseId: string): string {
  return `demo-forms-${useCaseId}`;
}

/**
 * Opens the forms demo page (no fragment).
 */
export async function openFormsDemo(page: Page): Promise<void> {
  await page.goto(DEMO_FORMS_ROUTE_PATH);
}

/**
 * Opens the forms demo and scrolls to the given use case via URL fragment.
 */
export async function navigateToFormsUseCase(page: Page, useCaseId: string): Promise<void> {
  await page.goto(`${DEMO_FORMS_ROUTE_PATH}#${useCaseId}`);

  const section = page.getByTestId(getDemoFormsUseCaseTestId(useCaseId));

  await section.scrollIntoViewIfNeeded();
  await expect(section).toBeVisible();
}
