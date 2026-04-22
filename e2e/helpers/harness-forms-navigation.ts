import type { Page } from '@playwright/test';

const harnessFormsPathPrefix = '/harness/forms/';

export function getHarnessFormsTestId(useCaseId: string): string {
  return `harness-forms-${useCaseId}`;
}

export async function navigateToHarnessFormCase(page: Page, useCaseId: string): Promise<void> {
  await page.goto(`${harnessFormsPathPrefix}${useCaseId}`);
}
