import { test, expect } from '@playwright/test';
import { addBackpackToCart, logIn, openCheckout } from './checkout-helpers';

test.describe('SCRUM-101 required checkout fields', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('Reject checkout when any required field is missing', async ({ page }) => {
    await logIn(page);
    await addBackpackToCart(page);
    await openCheckout(page);

    await page.locator('[data-test="continue"]').click();
    await expect(page.getByRole('alert')).toHaveText('Error: First Name is required');

    await page.locator('[data-test="firstName"]').fill('Test');
    await page.locator('[data-test="continue"]').click();
    await expect(page.getByRole('alert')).toHaveText('Error: Last Name is required');

    await page.locator('[data-test="lastName"]').fill('Customer');
    await page.locator('[data-test="continue"]').click();
    await expect(page.getByRole('alert')).toHaveText('Error: Postal Code is required');
    await expect(page).toHaveURL(/checkout-step-one\.html$/);
  });
});
