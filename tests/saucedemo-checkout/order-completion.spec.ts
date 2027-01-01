import { test, expect } from '@playwright/test';
import {
  addBackpackToCart,
  fillCheckoutInformation,
  logIn,
  openCheckout,
} from './checkout-helpers';

test.describe('SCRUM-101 order completion', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
  });

  test('Complete order and verify confirmation and cleared cart', async ({ page }) => {
    await logIn(page);
    await addBackpackToCart(page);
    await openCheckout(page);
    await fillCheckoutInformation(page);

    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/checkout-complete\.html$/);
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Back Home' })).toBeVisible();

    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});
