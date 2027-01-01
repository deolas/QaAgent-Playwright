import { test, expect } from '@playwright/test';
import { addBackpackToCart, logIn, openCheckout } from './checkout-helpers';

test.describe('SCRUM-101 invalid checkout data', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('Reject a non-alphanumeric customer name', async ({ page }) => {
    test.fail(true, 'AC5 requires rejecting invalid data; the live application accepts special characters.');

    await logIn(page);
    await addBackpackToCart(page);
    await openCheckout(page);
    await page.locator('[data-test="firstName"]').fill('!@');
    await page.locator('[data-test="lastName"]').fill('Customer');
    await page.locator('[data-test="postalCode"]').fill('10001');
    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/checkout-step-one\.html$/);
    await expect(page.getByRole('alert')).toBeVisible();
  });
});
