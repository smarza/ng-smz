import { expect, test } from '@playwright/test';
import { getDialogCustomButtonTestId, getDialogTestId, openDialogUseCase } from '../helpers/demos-dialog-navigation';

test.describe('Dialog customButtonsOrder', () => {
  test('customButtonsOrder("first") renders the custom button before cancel/confirm', async ({ page }) => {
    const root = 'custom-buttons-order';
    await openDialogUseCase(page, root);

    const custom = page.getByTestId(getDialogCustomButtonTestId(root, 'restore'));
    const cancel = page.getByTestId(getDialogTestId(root, 'cancel'));
    const confirm = page.getByTestId(getDialogTestId(root, 'confirm'));

    await expect(custom).toBeVisible();
    const [customBox, cancelBox, confirmBox] = await Promise.all([custom.boundingBox(), cancel.boundingBox(), confirm.boundingBox()]);

    expect(customBox.x).toBeLessThan(cancelBox.x);
    expect(cancelBox.x).toBeLessThan(confirmBox.x);
  });
});
